import Link from 'next/link';
import {parvaBooks,parvaGuides,parvaDirectoryPath,parvaHref,readingTime} from '@/lib/mahabharata-parvas';

export function ParvaDirectory({current}:{current?:string}){
 return <ol className="parvaDirectory">{parvaBooks.map(book=>{
  const guide=parvaGuides.find(g=>g.book===book.book);
  const content=<><span className="parvaNumber">{book.book}</span><div><h3>{book.name} <span lang="sa">{book.sanskrit}</span></h3><p>{book.summary}</p>{guide?<span className="parvaReadLabel">Read the book guide · {readingTime(guide)} min</span>:<span className="parvaPending">Detailed guide forthcoming</span>}</div>{guide&&<span aria-hidden="true" className="parvaArrow">→</span>}</>;
  return <li key={book.slug} id={book.slug}>{guide?<Link aria-current={current===book.slug?'page':undefined} href={parvaHref(book.book)!}>{content}</Link>:<div className="parvaUnpublished">{content}</div>}</li>;
 })}</ol>;
}
export function ParvaPagination({book}:{book:number}){
 const previous=parvaGuides.find(g=>g.book===book-1);
 const next=parvaGuides.find(g=>g.book===book+1);
 return <nav className="kandaPagination" aria-label="Read the Mahabharata in order">
 <Link href={previous?parvaDirectoryPath+'/'+previous.slug:parvaDirectoryPath}><span>← {previous?'Previous Parva':'All Parvas'}</span><strong>{previous?parvaBooks[previous.book-1].name:'Mahabharata reading guide'}</strong></Link>
 <Link href={next?parvaDirectoryPath+'/'+next.slug:parvaDirectoryPath+'#'+(parvaBooks[book]?.slug??'')}><span>{next?'Next Parva':'Next in the reading order'} →</span><strong>{parvaBooks[book]?.name??'All Parvas'}</strong></Link>
 </nav>
}
