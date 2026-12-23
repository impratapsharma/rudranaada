import {publishedArticles} from '@/lib/publications';
export const dynamic = 'force-dynamic';
import {site} from '@/lib/site';
export async function GET(){const items=publishedArticles().map(a=>'<item><title><![CDATA['+a.title+']]></title><link>'+site.url+'/articles/'+a.slug+'</link><guid>'+site.url+'/articles/'+a.slug+'</guid><pubDate>'+new Date(a.publishedAt).toUTCString()+'</pubDate><description><![CDATA['+a.description+']]></description></item>').join('');const xml='<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>RudraNāda</title><link>'+site.url+'</link><description>'+site.description+'</description>'+items+'</channel></rss>';return new Response(xml,{headers:{'Content-Type':'application/rss+xml; charset=utf-8'}})}
