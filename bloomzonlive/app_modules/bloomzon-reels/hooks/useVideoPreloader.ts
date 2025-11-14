import { useEffect, useState } from "react";

export function useVideoPreloader(urls: string[]) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const preload = async () => {
      for (const url of urls) {
        try {
          await fetch(url, { method: "HEAD" });
          console.log("Cached:", url);
        } catch (err) {
          console.log("Failed to cache:", url);
        }
      }
      setReady(true);
    };

    preload();
  }, [urls]);

  return ready;
}
