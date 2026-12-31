import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
import assert from 'node:assert/strict';

const blockers = [
  /\b(?:as an AI language model|insert (?:source|citation|internal link|image|paragraph|quote|text) here|replace (?:this|me) with (?:final|actual)|lorem ipsum dolor sit amet)\b/i,
  /\[(?:TODO|TK|TBD|citation needed|add (?:source|link|image))(?:\s*:[^\]]*)?\]/i,
  /\b(?:a guide to the seven-book text should|linking them should make that difference clear|this (?:guide|article|page) should (?:include|explain|mention|link|identify)|the writer should (?:add|include|cite))\b/i
];
const review = [
  /\b(?:the (?:poet|author|narrator) (?:takes|leads|guides|brings|invites|shows|tells) us|the poet (?:compares|struggles|describes|introduces)|the poem (?:takes us|gives the)|the narrative (?:moves|turns|shifts)|the book allows|the audience we glimpsed)\b/i,
  /\b(?:this (?:guide|article) (?:explores|delves|attributes)|the reader (?:can|should|is asked)|readers should|invites us to|the narrative foundation|in narrative terms|serves as a (?:reminder|testament))\b/i,
  /\bnot (?:just|merely|simply)\b[^.!?]{1,75}\bbut\b/i,
  /^one [^.,!?]{1,38}[,.] (?:one|two|many|heard)\b/i,
  /^(?:breakfast before the briefing|the questions that hold the story together|the things that are missing)$/i,
];
function classify(s) {
  if (blockers.some(r => r.test(s))) return 'block';
  if (review.some(r => r.test(s))) return 'review';
}
if (process.argv.includes('--test')) {
  assert.equal(classify('[Insert citation here]'),'block');
  assert.equal(classify('This guide should include background.'),'block');
  assert.equal(classify('One story, heard twice'),'review');
  assert.equal(classify('A teacher is not just a scholar but a guide.'),'review');
  assert.equal(classify('Rama asks the trees'),undefined);
  assert.equal(classify('Why did Sita refuse Hanuman’s offer?'),undefined);
  assert.equal(classify('The poet takes us into Ayodhya.'),'review');
  assert.equal(classify('Valmiki describes the streets of Ayodhya.'),undefined);
  assert.equal(classify('The poet Valmiki lived in a hermitage.'),undefined);
  console.log('Editorial fixtures passed.');
  process.exit(0);
}
const findings = [];
let count = 0;
function inspect(file) {
  const source=fs.readFileSync(file,'utf8');
  const seen=new Set();
  function check(value,line) {
    const s=value.replace(/\s+/g,' ').trim();
    if (!s || seen.has(s)) return;
    seen.add(s);
    const status=classify(s);
    if (status) findings.push({status,file,line,s});
  }
  if (file.endsWith('.json')) {
    function walk(obj) {
      if (typeof obj==='string') check(obj,0);
      else if (obj && typeof obj==='object') Object.values(obj).forEach(walk);
    }
    walk(JSON.parse(source));
  } else {
    const ast=ts.createSourceFile(file,source,ts.ScriptTarget.Latest,true);
    function visit(node) {
      if (ts.isStringLiteralLike(node)||ts.isJsxText(node)||ts.isTemplateLiteralToken(node))
        check(node.text,ast.getLineAndCharacterOfPosition(node.getStart(ast)).line+1);
      ts.forEachChild(node,visit);
    }
    visit(ast);
  }
  count++;
}
function scan(f) {
  if (fs.statSync(f).isDirectory()) {
    for (const name of fs.readdirSync(f)) scan(path.join(f,name));
  } else if (/\.(?:tsx?|json)$/.test(f)) inspect(f);
}
const targets=process.argv.slice(2).filter(x=>!x.startsWith('--'));
(targets.length?targets:['app','components','data','lib']).forEach(scan);
const errors=findings.filter(f=>f.status==='block');
const warnings=findings.length-errors.length;
for (const f of findings) {
  if (f.status==='block'||!process.argv.includes('--quiet'))
    console.log(f.status,f.file+(f.line?':'+f.line:''),f.s.slice(0,180));
}
console.log('Editorial scan:',count,'files,',errors.length,'blockers,',warnings,'review prompts. See docs/EDITORIAL_GUIDELINES.md and run npm run editorial:check for details.');
if (errors.length || (warnings && process.argv.includes('--strict'))) process.exitCode=1;
