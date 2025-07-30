import { readConfig, setUser } from './config';

function main() {
  setUser('Dldri');
  const cfg = readConfig();
  console.log(cfg);
}

main();
