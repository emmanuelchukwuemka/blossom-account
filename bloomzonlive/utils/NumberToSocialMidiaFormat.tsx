export default function numberToSocialMediaFormat(num: number): string {
  if (num === null || num === undefined || isNaN(num)) return "0";

  const absNum = Math.abs(num);
  let formatted = "";

  if (absNum < 1000) {
    formatted = absNum.toString();
  } else if (absNum < 1_000_000) {
    formatted = (absNum / 1000).toFixed(absNum % 1000 >= 100 ? 1 : 0) + "k";
  } else if (absNum < 1_000_000_000) {
    formatted = (absNum / 1_000_000).toFixed(absNum % 1_000_000 >= 100_000 ? 1 : 0) + "m";
  } else if (absNum < 1_000_000_000_000) {
    formatted = (absNum / 1_000_000_000).toFixed(absNum % 1_000_000_000 >= 100_000_000 ? 1 : 0) + "b";
  } else {
    formatted = (absNum / 1_000_000_000_000).toFixed(absNum % 1_000_000_000_000 >= 100_000_000_000 ? 1 : 0) + "t";
  }

  // remove unnecessary ".0"
  formatted = formatted.replace(/\.0+$/, "");

  return num < 0 ? "-" + formatted : formatted;
}
