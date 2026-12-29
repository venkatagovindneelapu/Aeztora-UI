import fs from "node:fs";
import path from "node:path";
import { UserError } from "../lib/print.ts";

const inside = (folder: string, ...names: string[]) => names.map((name) => path.join(folder, name)).filter((file) => fs.existsSync(file));

/** True when package.json names React. Next.js, Vite and the others all do. A file that cannot be read counts as yes: shadcn then says what is wrong. */
function usesReact(folder: string) {
  try {
    const { dependencies, devDependencies, peerDependencies } = JSON.parse(fs.readFileSync(path.join(folder, "package.json"), "utf8"));
    return "react" in { ...dependencies, ...devDependencies, ...peerDependencies };
  } catch {
    return true;
  }
}

/** Folders one level down that hold a React app, for people who stand one folder too high. */
const appsBelow = (folder: string) =>
  fs
    .readdirSync(folder, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && entry.name !== "node_modules" && !entry.name.startsWith("."))
    .map((entry) => entry.name)
    .filter((name) => inside(path.join(folder, name), "package.json").length > 0 && usesReact(path.join(folder, name)));

/** components.json says where components live. It is written once, by the first setup. */
export const isSetUp = (folder: string) => inside(folder, "components.json").length > 0;

export function checkProject(folder: string) {
  const start = "Start a new app with: npx create-next-app@latest my-app";
  const [app] = fs.existsSync(folder) ? appsBelow(folder) : [];
  const next = app ? `There is one in the folder "${app}". Go there with: cd "${app}"` : `Go to the folder of your app and run the command again.\n${start}`;
  if (inside(folder, "package.json").length === 0) throw new UserError(`There is no package.json in ${folder}, so this is not an app.\n${next}`);
  if (!isSetUp(folder) && !usesReact(folder)) throw new UserError(`${folder} is not a React app: its package.json does not list React.\n${next}`);
}

/** Files of your own that the first setup would replace. */
export const inTheWay = (folder: string) =>
  ["", "src", "app"].flatMap((base) => inside(path.join(folder, base), "components/ui/button.tsx", "lib/utils.ts")).map((file) => path.relative(folder, file).replaceAll("\\", "/"));
