import { eq } from 'drizzle-orm';
import { db } from '..';
import { feeds, users } from '../schema';
import { firstOrUndefined } from './utils';

export async function createFeed(
  feedName: string,
  url: string,
  userId: string
) {
  const result = await db
    .insert(feeds)
    .values({
      name: feedName,
      url,
      user_id: userId,
    })
    .returning();

  return firstOrUndefined(result);
}

export async function getFeeds() {
  const result = await db
    .select({
      name: feeds.name,
      url: feeds.url,
      createdBy: users.name,
    })
    .from(feeds)
    .leftJoin(users, eq(feeds.id, users.id));
  return result;
}
