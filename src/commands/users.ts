import { setUser } from '../config';

export function handlerLogin(cmdName: string, ...args: string[]): void {
  if (args.length !== 1) {
    throw new Error(`Usage: ${cmdName} <name>`);
  }

  const user = args[0];
  setUser(user);
  console.log('User switched successfully!');
}
