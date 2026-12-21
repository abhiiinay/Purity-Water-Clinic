import { useEffect, useState } from 'react';

/**
 * Returns a number that goes up whenever the observed element settles at a new size.
 * Use it as a React `key` on an embedded iframe (such as Google Maps) so the embed is
 * reloaded at its new size. Google Maps otherwise keeps drawing at the size it first
 * loaded at, leaving part of the box grey after a resize, phone rotation or DevTools switch.
 */
export default function useRemountOnResize(ref, delay = 300) {
  const [version, setVersion] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element || !('ResizeObserver' in window)) return undefined;

    let lastWidth = element.clientWidth;
    let lastHeight = element.clientHeight;
    let timer;

    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (Math.abs(width - lastWidth) < 2 && Math.abs(height - lastHeight) < 2) return;
      lastWidth = width;
      lastHeight = height;
      clearTimeout(timer);
      timer = setTimeout(() => setVersion((value) => value + 1), delay);
    });

    observer.observe(element);
    return () => {
      observer.disconnect();
      clearTimeout(timer);
    };
  }, [ref, delay]);

  return version;
}
