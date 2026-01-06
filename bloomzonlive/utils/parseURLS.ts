export default function parseURLs(urls:string | Array<string>): Array<string> {
  if (typeof urls === "string") {
    return urls.split(",").map(url => url.trim());
  }
  return urls.map(url => url.trim());
}
