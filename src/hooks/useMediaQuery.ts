import { useEffect, useState } from "react";

export default function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);

    const listener = () => setMatches(media.matches);

    if (media.matches !== matches) {
      listener();
    }

    window.addEventListener("resize", listener);

    return () => window.removeEventListener("resize", listener);
  }, [query, matches]);

  return matches;
}
