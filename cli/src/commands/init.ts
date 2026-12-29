import path from "node:path";
import { command, itemUrl } from "../config/settings.ts";
import { has, valueOf, type Args } from "../lib/args.ts";
import { print, UserError } from "../lib/print.ts";
import { checkProject, inTheWay, isSetUp } from "../services/project.ts";
import { runShadcn } from "../services/shadcn.ts";

export const projectFolder = (flags: string[]) => path.resolve(valueOf(flags, "-c", "--cwd") ?? ".");

/** Sets the project up with our theme and button, so the plain shadcn ones never land in it. */
export async function setUp(flags: string[], force = false) {
  const folder = projectFolder(flags);
  checkProject(folder);
  const own = inTheWay(folder);
  if (own.length && !force) {
    throw new UserError(`Setting up would replace ${own.join(" and ")}.\nTo keep your version, rename it first. If replacing is fine, run: npx ${command} init --force`);
  }
  return runShadcn(["init", "--defaults", itemUrl("button"), "--cwd", folder, ...(force ? ["--force"] : [])]);
}

export async function init({ flags }: Args) {
  const force = has(flags, "-f", "--force");
  if (isSetUp(projectFolder(flags)) && !force) {
    print(`This project is already set up. Add something with: npx ${command} add button`);
    return 0;
  }
  return setUp(flags, force);
}
