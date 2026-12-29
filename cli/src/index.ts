#!/usr/bin/env node
import { add } from "./commands/add.ts";
import { help } from "./commands/help.ts";
import { init } from "./commands/init.ts";
import { list } from "./commands/list.ts";
import { login, logout } from "./commands/login.ts";
import { command, version } from "./config/settings.ts";
import { readArgs, type Args } from "./lib/args.ts";
import { print, red, UserError } from "./lib/print.ts";

const commands: Record<string, (args: Args) => number | Promise<number>> = { add, init, list, login, logout };

async function run([name, ...rest]: string[]) {
  if (name === "-v" || name === "--version") {
    print(version);
    return 0;
  }
  if (!name || name === "help" || [name, ...rest].some((word) => word === "-h" || word === "--help")) return help();
  if (!Object.hasOwn(commands, name)) throw new UserError(`"${name}" is not a command. Did you mean: npx ${command} add ${name}`);
  return commands[name](readArgs(rest));
}

try {
  process.exitCode = await run(process.argv.slice(2));
} catch (error) {
  if (!(error instanceof UserError)) throw error;
  console.error(red(error.message));
  process.exitCode = 1;
}
