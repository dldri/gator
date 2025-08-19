import { db } from '..';
import { feeds } from '../schema';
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
