export function AlphaToNumerics(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z]/g, "")
    .split("")
    .map(char => char.charCodeAt(0) - 96)
    .join("");
}
