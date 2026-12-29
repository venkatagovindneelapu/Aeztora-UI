import { command, siteUrl, version } from "../config/settings.ts";
import { bold, print } from "../lib/print.ts";

export function help() {
  print(`
${bold(command)} ${version}
Add components and blocks to your React project. The code becomes yours.

${bold("Commands")}
  npx ${command} add <names>      add one or more components or blocks
  npx ${command} list [word]      show every name, or what matches a word ("free", "pro")
  npx ${command} login [key]      open Pro on this computer with your licence key
  npx ${command} logout           remove the key from this computer
  npx ${command} init             set up a project (the first "add" does this for you)

${bold("Options for add")}
  -o, --overwrite    replace files you already have, without asking
  -y, --yes          do not ask before starting
  -c, --cwd <path>   work in another folder
  -p, --path <path>  put the files in another folder
  -a, --all          add everything your licence covers
      --dry-run      show what would change, write nothing

See everything at ${siteUrl}
`);
  return 0;
}
