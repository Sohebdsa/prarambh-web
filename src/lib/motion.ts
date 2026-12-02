/**
 * Shared scroll-reveal trigger. A low `amount` and no negative root margin means a block
 * starts animating as soon as ~10% of it is on screen, so tall stacked sections on small
 * phones never sit at their hidden (opacity 0) state.
 */
export const revealViewport = { once: true, amount: 0.1 } as const;
