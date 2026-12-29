import { command } from "../config/settings.ts";
import { has, without, type Args } from "../lib/args.ts";
import { bold, dim, print, UserError } from "../lib/print.ts";
import { checkProject, isSetUp } from "../services/project.ts";
import { readKey } from "../services/licence.ts";
import { sourcesFor } from "../services/pro.ts";
import { findNames, readItems } from "../services/registry.ts";
import { runShadcn } from "../services/shadcn.ts";
import { projectFolder, setUp } from "./init.ts";

export async function add({ names: typed, flags }: Args) {
  const all = has(flags, "-a", "--all");
  if (!typed.length && !all) throw new UserError(`Say what to add, for example: npx ${command} add button dialog\nSee every name with: npx ${command} list`);

  const folder = projectFolder(flags);
  checkProject(folder);
  const items = await readItems();
  // Without a key, "everything" is everything that is free.
  const names = all ? items.filter((item) => !item.pro || readKey()).map((item) => item.name) : findNames(typed, items);
  if (all && names.length < items.length) print(dim(`Adding the ${names.length} free items. The other ${items.length - names.length} are part of Pro.`));
  const { sources, from, clean } = await sourcesFor(names, items);

  try {
    if (!isSetUp(folder)) {
      if (has(flags, "--dry-run", "--diff", "--view")) throw new UserError(`This project is not set up yet. Run this first: npx ${command} init`);
      print(bold("First time in this project, setting it up."));
      const code = await setUp(flags);
      if (code !== 0) return code;
      print(bold(`Adding ${names.length > 5 ? `${names.length} items` : names.join(", ")}.`));
    }
    // --all means our whole kit. shadcn would read it as its own.
    return await runShadcn(["add", ...sources, ...without(flags, "-c", "--cwd", "-a", "--all"), "--cwd", folder], from);
  } finally {
    clean();
  }
}
