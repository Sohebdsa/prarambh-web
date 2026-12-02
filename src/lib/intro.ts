// No React here: the layout (a server component) imports introBootScript as a plain string.
// The hook lives in useIntroReady.ts.

/**
 * The preloader tells the page when its reveal is far enough along for the hero and nav to
 * animate in, so their entrances play on screen instead of behind the loader.
 */
export const introEvent = "prarambh:intro";
/** sessionStorage key: the loader plays once per tab, not on every reload. */
export const introSessionKey = "prarambh-intro";

/**
 * Marks a tab that has already seen the loader, so it is skipped. Note this runs when Next's
 * runtime boots (beforeInteractive scripts are queued in self.__next_s), i.e. after first paint;
 * that is why "closed" is the CSS default for .gp-page rather than something this script sets.
 */
export const introBootScript = `try{if(sessionStorage.getItem("${introSessionKey}"))document.documentElement.dataset.intro="seen";}catch(e){}`;

declare global {
  interface Window {
    __prarambhIntro?: boolean;
  }
}

export function signalIntro() {
  if (window.__prarambhIntro) return;
  window.__prarambhIntro = true;
  window.dispatchEvent(new Event(introEvent));
}
