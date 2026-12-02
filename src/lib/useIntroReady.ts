"use client";

import { useEffect, useState } from "react";
import { introEvent } from "@/lib/intro";

/** True once the preloader has opened onto the page (or was skipped). */
export function useIntroReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (window.__prarambhIntro) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- the signal may have fired before this mounted
      setReady(true);
      return;
    }
    const on = () => setReady(true);
    window.addEventListener(introEvent, on);
    // Safety net: if the loader ever fails, the hero still appears.
    const fallback = window.setTimeout(on, 12000);
    return () => {
      window.removeEventListener(introEvent, on);
      window.clearTimeout(fallback);
    };
  }, []);
  return ready;
}
