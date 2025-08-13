import { XMLParser } from 'fast-xml-parser';

export type RSSFeed = {
  channel: {
    title: string;
    link: string;
    description: string;
    item: RSSItem[];
  };
};

export type RSSItem = {
  title: string;
  link: string;
  description: string;
  pubDate: string;
};

export async function fetchFeed(feedURL: string) {
  const myHeaders = new Headers();
  myHeaders.append('User-Agent', 'gator');
  const options: RequestInit = {
    method: 'GET',
    headers: myHeaders,
  };
  const res = await fetch(feedURL, options);
  if (!res.ok) {
    throw new Error(`Failed to fetch feed: ${res.status} ${res.statusText}`);
  }

  const xml = await res.text();
  const parser = new XMLParser();
  const result = parser.parse(xml);

  const channel = result.rss?.channel;
  if (!channel) {
    throw new Error('Failed to parse channel');
  }

  if (!(channel.title && channel.link && channel.description && channel.item)) {
    throw new Error(
      '"Title", "Link", "Description", or "Item" field is missing'
    );
  }

  const items = Array.isArray(channel.item) ? channel.item : [channel.item];
  const rssItems: RSSItem[] = [];

  for (const item of items) {
    if (!(item.title && item.link && item.description && item.pubDate)) {
      continue;
    }
    rssItems.push({
      title: item.title,
      link: item.link,
      description: item.description,
      pubDate: item.pubDate,
    });
  }

  const rss: RSSFeed = {
    channel: {
      title: channel.title,
      link: channel.link,
      description: channel.description,
      item: rssItems,
    },
  };

  return rss;
}
