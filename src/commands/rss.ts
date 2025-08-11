import { fetchFeed } from 'src/lib/rss/rss';

export async function handlerAgg(
  cmdName: string,
  ...args: string[]
): Promise<void> {
  if (args.length !== 1) {
    throw new Error(`Usage: ${cmdName} <url>`);
  }
  const feedUrl = args[0];
  const feedData = await fetchFeed(feedUrl);
  console.log(feedData);
}
