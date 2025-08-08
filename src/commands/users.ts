import { createUser, deleteUsers, getUser } from 'src/lib/db/queries/users';
import { setUser } from '../config';

export async function handlerLogin(
  cmdName: string,
  ...args: string[]
): Promise<void> {
  if (args.length !== 1) {
    throw new Error(`Usage: ${cmdName} <name>`);
  }

  const userName = args[0];
  const existingUser = await getUser(userName);
  if (!existingUser) {
    throw new Error(`User ${userName} not found`);
  }
  setUser(existingUser.name);
  console.log('User switched successfully!');
}

export async function handlerRegister(
  cmdName: string,
  ...args: string[]
): Promise<void> {
  if (args.length !== 1) {
    throw new Error(`Usage: ${cmdName} <name>`);
  }

  const userName = args[0];
  const user = await createUser(userName);
  if (!user) {
    throw new Error(`User ${userName} not found`);
  }

  setUser(user.name);
  console.log('User created successfully!');
}

export async function handlerReset(): Promise<void> {
  const deletedUsers = await deleteUsers();
  if (!deletedUsers) {
    throw new Error('Delete failed. Table Users has no User');
  }

  console.log('Table User has been reset');
}
