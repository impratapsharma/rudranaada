"""Regenerate from the website's exact reader. Run with Node 24, Python 3,
PangoCairo and the Noto Serif Indic fonts installed."""
import json
import subprocess
import tempfile
from pathlib import Path
import ctypes as ct
V, S, I, D = ct.c_void_p, ct.c_char_p, ct.c_int, ct.c_double
c=ct.CDLL("libcairo.so.2")
p=ct.CDLL("libpangocairo-1.0.so.0")
def bind(lib,name,result,*args):
    f=getattr(lib,name)
    f.restype=result
    f.argtypes=args
    return f
pdf=bind(c,'cairo_pdf_surface_create',V,S,D,D)
metadata=bind(c,'cairo_pdf_surface_set_metadata',None,V,I,S)
create=bind(c,'cairo_create',V,V)
move=bind(c,'cairo_move_to',None,V,D,D)
colorize=bind(c,'cairo_set_source_rgb',None,V,D,D,D)
rect=bind(c,'cairo_rectangle',None,V,D,D,D,D)
fill=bind(c,'cairo_fill',None,V)
advance=bind(c,'cairo_show_page',None,V)
finish=bind(c,'cairo_surface_finish',None,V)
destroy=bind(c,'cairo_destroy',None,V)
release=bind(c,'cairo_surface_destroy',None,V)
new=bind(p,'pango_cairo_create_layout',V,V)
font_desc=bind(p,'pango_font_description_from_string',V,S)
font_size=bind(p,'pango_font_description_set_absolute_size',None,V,D)
set_font=bind(p,'pango_layout_set_font_description',None,V,V)
set_width=bind(p,'pango_layout_set_width',None,V,I)
spacing=bind(p,'pango_layout_set_spacing',None,V,I)
wrap=bind(p,'pango_layout_set_wrap',None,V,I)
set_text=bind(p,'pango_layout_set_text',None,V,S,I)
unknown=bind(p,'pango_layout_get_unknown_glyphs_count',I,V)
measure=bind(p,'pango_layout_get_pixel_size',None,V,V,V)
show=bind(p,'pango_cairo_show_layout',None,V,V)
free=bind(p,'pango_font_description_free',None,V)
unref=bind(p,'g_object_unref',None,V)

root = Path(__file__).resolve().parents[1]
out = root / "public/downloads"
out.mkdir(exist_ok=True, parents=True)
with tempfile.TemporaryDirectory() as tmp:
    for name in ["vishnu-sahasranama", "indic-script", "sanskrit-iast", "recitation"]:
        file = root / "lib" / (name + ".ts")
        data = file.read_text()
        for dep in ["indic-script","sanskrit-iast"]:
            data = data.replace("'@/lib/" + dep + "'", "'./" + dep + ".ts'")
        (Path(tmp) / file.name).write_text(data)
    editions = json.loads(subprocess.check_output(["node", "--input-type=module", "-e", """
import {languages,renderText,localNumber} from './recitation.ts';
import {vishnuSahasranamaSections as sections} from './vishnu-sahasranama.ts';
console.log(JSON.stringify(languages.map(lang=>[lang,sections.map(s=>[
  renderText(s.title,lang),s.blocks.map(b=>[
    b.type, b.number ? localNumber(b.number,lang) : '', !!b.additional,
    b.lines ? b.lines.map((line,i)=>renderText(line,lang)+
      (i===b.lines.length-1 ? (lang==='english'?' ||':' ॥') :
       i%2===1 ? (lang==='english'?' |':' ।') : '')).join('\\n') : renderText(b.text,lang)
  ])
])])));
"""], cwd=tmp))

ink=(.13,.12,.10)
red=(.48,.16,.12)
def put(text,x,y,size,width=475,color=ink,font='Noto Serif',draw=True):
    layout=new(ctx)
    desc=font_desc(font.encode())
    font_size(desc,size*1024)
    set_font(layout,desc)
    set_width(layout,width*1024)
    wrap(layout,2)
    spacing(layout,3072)
    set_text(layout,text.encode(),-1)
    assert not unknown(layout), (lang,text)
    w,h=I(),I()
    measure(layout,ct.byref(w),ct.byref(h))
    w,h=w.value,h.value
    if draw:
        assert x+w<590 and y+h<842, (page,text)
        move(ctx,x,y)
        colorize(ctx,*color)
        show(ctx,layout)
    unref(layout)
    free(desc)
    return h

for lang,sections in editions:
    label={'english':'Roman','telugu':'Telugu','kannada':'Kannada','hindi':'Devanagari'}[lang]
    font='Noto Serif'+(' '+label if lang!='english' else '')
    surface=pdf(str(out / ('vishnu-sahasranama-'+lang+'.pdf')).encode(),595,842)
    metadata(surface,0,('Vishnu Sahasranama · '+label).encode())
    ctx=create(surface)
    page=0
    def begin():
        global page
        if page:
            advance(ctx)
        page+=1
        put('R U D R A N Ā D A',42,28,10,color=red)
        put('Vishnu Sahasranāma   /   '+label,345,26,11)
        colorize(ctx,.76,.62,.43)
        for y in (50,790):
            rect(ctx,42,y,510,.65)
        fill(ctx)
        put('rudranaada.com/stotrams/vishnu-sahasranama'+('' if lang=='english' else '/'+lang),42,801,9,color=red)
        put(str(page),530,800,10)
        return 69
    y=begin()
    count=0
    for title,blocks in sections:
        heights=[]
        for kind,num,extra,txt in blocks:
            sz=14 if kind=='speaker' else 15
            heights.append(put(txt,78,0,sz,474,font=font,draw=False)+(19 if extra else 0)+13)
        heading=put(title,42,0,19,510,font=font,draw=False)+16
        if y+heading+sum(heights[:2])>782:
            y=begin()
        put(title,42,y,19,510,red,font)
        y+=heading
        for i,(kind,num,extra,txt) in enumerate(blocks):
            need=heights[i]+(heights[i+1] if kind=='speaker' and i+1<len(blocks) else 0)
            if y+need>782:
                y=begin()
                put(title,42,y,12,510,red,font)
                y+=33
            if num:
                put(num,42,y+3,11,34,red,font)
            if extra:
                put('Additional prayer',78,y,10,color=red)
            put(txt,78,y+(19 if extra else 0),14 if kind=='speaker' else 15,474,red if kind=='speaker' else ink,font)
            y+=heights[i]
            assert y<=782
            count+=1
        y+=12
    destroy(ctx)
    finish(surface)
    release(surface)
    print(label,page,count)
