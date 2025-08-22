import { readConfig } from 'src/config';
import { createFeed, getFeeds } from 'src/lib/db/queries/feeds';
import { getUser } from 'src/lib/db/queries/users';
import type { Feed, User } from 'src/lib/db/schema';

export async function handlerAddFeed(
  cmdName: string,
  ...args: string[]
): Promise<void> {
  if (args.length !== 2) {
    throw new Error(`Usage: ${cmdName} <feed_name> <url>`);
  }

  const config = readConfig();
  const user = await getUser(config.currentUserName);

  if (!user) {
    throw new Error(`User ${config.currentUserName} not found`);
  }

  const feedName = args[0];
  const url = args[1];

  const feed = await createFeed(feedName, url, user.id);
  if (!feed) {
    throw new Error('Failed to create feed');
  }

  printFeed(feed, user);
}

function printFeed(feed: Feed, user: User) {
  console.log('====================');
  console.log('Feed created successfully:');
  console.log(`* ID:        ${feed.id}`);
  console.log(`* Created:   ${feed.createdAt}`);
  console.log(`* Updated:   ${feed.updatedAt}`);
  console.log(`* Name:      ${feed.name}`);
  console.log(`* URL:       ${feed.url}`);
  console.log(`* User:      ${user.name}`);
}

export async function handlerFeeds() {
  const feeds = await getFeeds();
  if (!feeds) {
    throw new Error('No feeds found');
  }

  for (const feed of feeds) {
    console.log('====================');
    console.log(`*Name:         ${feed.name}`);
    console.log(`*URL:          ${feed.url}`);
    console.log(`*Created By:   ${feed.createdBy}`);
  }
  console.log('====================');
}
