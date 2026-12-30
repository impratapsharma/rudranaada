import {hymnPaths} from '@/lib/hymns';
import {publishedArticles} from '@/lib/publications';
export const dynamic = 'force-dynamic';
import type {MetadataRoute} from 'next';
import {fullSongs,deityHubs} from '@/lib/content';
import {site} from '@/lib/site';
import {festivalGuides} from '@/lib/festival-guides';
import {kandaGuides} from '@/lib/ramayana';
import {parvaDirectoryPath,parvaGuides,parvasUpdatedAt,parvaDate} from '@/lib/mahabharata-parvas';
import {characterPath,charactersUpdatedAt} from '@/lib/mahabharata-characters';

const majorFestivalSlugs=new Set([
  'diwali','navratri','maha-shivaratri','janmashtami','ganesh-chaturthi',
  'rama-navami','holi','dhanteras','kali-puja','govardhan-puja'
]);

export default function sitemap():MetadataRoute.Sitemap{
  const staticRoutes=[
    {path:'/mahabharata/arjuna-wives-and-children',priority:0.85,frequency:'monthly' as const},
    {path:'/mahabharata/kurukshetra-war',priority:0.85,frequency:'monthly' as const},
    ...hymnPaths.map(path=>({path,priority:0.85,frequency:'monthly' as const})),
    {path:'',priority:1,frequency:'weekly' as const},
    {path:'/festivals',priority:0.95,frequency:'weekly' as const},
    {path:'/mahabharata',priority:0.9,frequency:'weekly' as const},
    {path:'/mahabharata/educators',priority:0.85,frequency:'monthly' as const},
    {path:'/mahabharata/family-tree',priority:0.9,frequency:'monthly' as const},
    {path:parvaDirectoryPath,priority:0.9,frequency:'monthly' as const},
    {path:characterPath,priority:0.9,frequency:'monthly' as const},
    {path:'/bhagavad-gita',priority:0.95,frequency:'monthly' as const},
    {path:'/ramayana/characters',priority:0.85,frequency:'monthly' as const},
    {path:'/ramayana/family-tree',priority:0.85,frequency:'monthly' as const},
    {path:'/ramayana/four-marriages',priority:0.85,frequency:'monthly' as const},
    {path:'/ramayana/war-in-lanka',priority:0.85,frequency:'monthly' as const},
    {path:'/ramayana/educators',priority:0.85,frequency:'monthly' as const},
    {path:'/ramayana',priority:0.9,frequency:'weekly' as const},
    {path:'/deities',priority:0.9,frequency:'weekly' as const},
    {path:'/mantras',priority:0.9,frequency:'weekly' as const},
    {path:'/stotrams',priority:0.95,frequency:'weekly' as const},
    {path:'/stotrams/vishnu-sahasranama',priority:0.95,frequency:'monthly' as const},
    {path:'/stotrams/vishnu-sahasranama/hindi',priority:0.9,frequency:'monthly' as const},
    {path:'/stotrams/vishnu-sahasranama/telugu',priority:0.9,frequency:'monthly' as const},
    {path:'/stotrams/vishnu-sahasranama/kannada',priority:0.9,frequency:'monthly' as const},
    {path:'/music',priority:0.9,frequency:'weekly' as const},
    {path:'/guru',priority:0.85,frequency:'weekly' as const},
    {path:'/festivals/2027',priority:0.85,frequency:'weekly' as const},
    {path:'/festivals/2026',priority:0.35,frequency:'yearly' as const},
    {path:'/articles',priority:0.8,frequency:'weekly' as const},
    {path:'/about',priority:0.6,frequency:'monthly' as const},
    {path:'/authors/pratap',priority:0.55,frequency:'monthly' as const}
  ];

  return [
    ...staticRoutes.map(route=>({
      url:site.url+route.path,
      changeFrequency:route.frequency,
      ...(route.path==='/mahabharata/educators'?{lastModified:new Date('2026-12-30')}:route.path.startsWith('/ramayana')?{lastModified:new Date('2026-12-30')}:route.path===characterPath?{lastModified:new Date(charactersUpdatedAt)}:route.path===parvaDirectoryPath?{lastModified:new Date(parvasUpdatedAt)}:{}),
      priority:route.priority
    })),
    ...parvaGuides.map(guide=>({url:site.url+parvaDirectoryPath+'/'+guide.slug,lastModified:new Date(parvaDate(guide)),changeFrequency:'monthly' as const,priority:0.9})),
    ...kandaGuides.map(guide=>({
      url:site.url+'/ramayana/'+guide.slug,
      lastModified:new Date('2026-12-30'),
      changeFrequency:'monthly' as const,
      priority:0.82
    })),
    ...deityHubs.map(deity=>({
      url:site.url+'/deities/'+deity.slug,
      changeFrequency:'monthly' as const,
      priority:0.82
    })),
    ...festivalGuides.map(guide=>({
      url:site.url+'/festivals/'+guide.slug,
      lastModified:new Date(guide.updatedAt??guide.publishedAt),
      changeFrequency:'monthly' as const,
      priority:majorFestivalSlugs.has(guide.slug)?0.86:0.78
    })),
    ...publishedArticles().map(article=>({
      url:site.url+'/articles/'+article.slug,
      lastModified:new Date(article.updatedAt??article.publishedAt),
      changeFrequency:'monthly' as const,
      priority:0.76
    })),
    ...fullSongs.map(video=>({
      url:site.url+'/music/'+video.slug,
      lastModified:new Date(video.publishedAt),
      changeFrequency:'monthly' as const,
      priority:video.slug==='uth-parth'||video.slug==='kalabhairava-ashtakam'?0.84:0.74
    }))
  ];
}
