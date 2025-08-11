import { XMLParser } from 'fast-xml-parser';

export async function fetchFeed(feedURL: string) {
  const myHeaders = new Headers();
  myHeaders.append('User-Agent', 'gator');
  const options: RequestInit = {
    method: 'GET',
    headers: myHeaders,
  };
  const response = await (await fetch(feedURL, options)).text();

  const parser = new XMLParser();
  const jObj = parser.parse(response);
  if (!jObj.rss.channel) {
    throw new Error('The "channel" field is missing from the RSS Feed');
  }
  const channel = jObj.rss.channel;
  if (!(channel.title && channel.link && channel.description)) {
    throw new Error('"Title", "Link", or "Description" field is missing');
  }
  const title = channel.title;
  const link = channel.link;
  const description = channel.description;
  return { title, link, description };
}

export interface RSSFeed {
  channel: {
    title: string;
    link: string;
    description: string;
    item: RSSItem[];
  };
}

export type RSSItem = {
  title: string;
  link: string;
  description: string;
  pubDate: string;
};
