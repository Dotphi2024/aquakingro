export interface LegacyWindow extends Window {
  jQuery?: {
    (selector: unknown): {
      fancybox?: () => void;
    };
  };
  Swiper?: new (
    el: Element | string,
    options: Record<string, unknown>
  ) => {
    destroy: (deleteInstance?: boolean, cleanStyles?: boolean) => void;
  };
  AOS?: {
    init: (options?: Record<string, unknown>) => void;
    refreshHard?: () => void;
  };
}

/**
 * Waits until a condition against window returns true (used because vendor
 * scripts load sequentially after hydration).
 */
export function waitForGlobal(
  predicate: (w: LegacyWindow) => boolean,
  callback: (w: LegacyWindow) => void,
  timeoutMs = 10000
): () => void {
  let cancelled = false;
  const started = Date.now();
  let timer: ReturnType<typeof setTimeout> | undefined;

  const check = () => {
    if (cancelled) return;
    const w = window as LegacyWindow;
    if (predicate(w)) {
      callback(w);
      return;
    }
    if (Date.now() - started < timeoutMs) {
      timer = setTimeout(check, 50);
    }
  };

  check();
  return () => {
    cancelled = true;
    if (timer) clearTimeout(timer);
  };
}
