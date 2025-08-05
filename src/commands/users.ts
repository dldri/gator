import { setUser } from '../config';

export async function handlerLogin(
  cmdName: string,
  ...args: string[]
): Promise<void> {
  if (args.length !== 1) {
    throw new Error(`Usage: ${cmdName} <name>`);
  }

  const user = args[0];
  await setUser(user);
  console.log('User switched successfully!');
}
