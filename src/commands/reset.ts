import { deleteUsers } from 'src/lib/db/queries/users';

export async function handlerReset(): Promise<void> {
  const deletedUsers = await deleteUsers();
  if (!deletedUsers) {
    throw new Error('Delete failed. Table Users has no User');
  }

  console.log(
    `Table User has been reset. ${deletedUsers.count} record(s) deleted.`
  );
}
