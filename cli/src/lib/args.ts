const NEEDS_VALUE = new Set(["-c", "--cwd", "-p", "--path"]);
const MAY_HAVE_PATH = new Set(["--diff", "--view"]);

export interface Args {
  names: string[];
  /** Everything that starts with a dash, with its value. Passed on to shadcn as it is. */
  flags: string[];
}

/** Splits "button --path src/ui --yes" into names and flags. */
export function readArgs(input: string[]): Args {
  const names: string[] = [];
  const flags: string[] = [];
  for (let i = 0; i < input.length; i++) {
    const word = input[i];
    if (!word.startsWith("-")) {
      names.push(word);
      continue;
    }
    flags.push(word);
    const next = input[i + 1];
    if (next !== undefined && (NEEDS_VALUE.has(word) || (MAY_HAVE_PATH.has(word) && /[./\\]/.test(next)))) {
      flags.push(next);
      i++;
    }
  }
  return { names, flags };
}

export const has = (flags: string[], ...options: string[]) => flags.some((flag) => options.includes(flag));

/** The flags without these options and their values. */
export function without(flags: string[], ...options: string[]) {
  const isValueOf = (before: string | undefined) => before !== undefined && NEEDS_VALUE.has(before) && options.includes(before);
  return flags.filter((flag, at) => !options.includes(flag) && !isValueOf(flags[at - 1]) && !options.some((option) => flag.startsWith(`${option}=`)));
}

export function valueOf(flags: string[], ...options: string[]) {
  const at = flags.findIndex((flag) => options.includes(flag));
  if (at >= 0) return flags[at + 1];
  return flags.find((flag) => options.some((option) => flag.startsWith(`${option}=`)))?.split("=").slice(1).join("=");
}
