export async function fetchFeed(feedURL: string) {
  const myHeaders = new Headers();
  myHeaders.append('User-Agent', 'gator');
  const options: RequestInit = {
    method: 'GET',
    headers: myHeaders,
  };
  const response = (await fetch(feedURL, options)).text();
  return response;
}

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
