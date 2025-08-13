import { fetchFeed } from 'src/lib/rss';

export async function handlerAgg(_: string): Promise<void> {
  const feedUrl = 'https://www.wagslane.dev/index.xml';
  const feedData = await fetchFeed(feedUrl);
  const feedDataStr = JSON.stringify(feedData, null, 2);
  console.log(feedDataStr);
}
