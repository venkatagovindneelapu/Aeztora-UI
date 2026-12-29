import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";

/** The shadcn tool does the writing: it knows every framework, folder setup and package manager. "from" is the folder it is started in. */
export function runShadcn(args: string[], from?: string): Promise<number> {
  const tool = fileURLToPath(import.meta.resolve("shadcn"));
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [tool, ...args], { stdio: "inherit", cwd: from });
    child.on("error", reject);
    child.on("exit", (code) => resolve(code ?? 1));
  });
}
