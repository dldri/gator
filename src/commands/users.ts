import { createUser, getUser, getUsers } from 'src/lib/db/queries/users';
import { readConfig, setUser } from '../config';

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

export async function handlerUsers(): Promise<void> {
  const users = await getUsers();
  if (!users) {
    throw new Error('No user found');
  }

  const currentUser = readConfig().currentUserName;

  for (const user of users) {
    if (user.name !== currentUser) {
      console.log(`* ${user.name}`);
    } else {
      console.log(`* ${user.name} (current)`);
    }
  }
}
