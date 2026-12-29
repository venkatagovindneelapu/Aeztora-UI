const plain = Boolean(process.env.NO_COLOR) || !process.stdout.isTTY;
const style = (open: number, close: number) => (text: string) => (plain ? text : `\u001b[${open}m${text}\u001b[${close}m`);

export const bold = style(1, 22);
export const dim = style(2, 22);
export const red = style(31, 39);

export const print = (text = "") => console.log(text);

/** A mistake the person can fix. It is shown as plain words, without a stack trace. */
export class UserError extends Error {}

/** Breaks a list of names over lines that fit the window. */
export function wrap(words: string[], indent: string, width = Math.min(process.stdout.columns ?? 80, 100)) {
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    if (line && indent.length + line.length + word.length + 2 > width) {
      lines.push(line);
      line = "";
    }
    line += line ? `  ${word}` : word;
  }
  return [...lines, line].map((text) => indent + text).join("\n");
}
