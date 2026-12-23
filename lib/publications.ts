import {articles,type Article} from './content';
import {editions} from './editions';
import {calendar} from './calendar';

// Server routes call this on each request, including warm instances. Never cache at module scope.
export function publishedArticles():Article[]{
  return [...calendar(editions,Date.now()).live,...articles];
}
