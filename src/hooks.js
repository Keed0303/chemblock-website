import { useEffect, useRef } from 'react';

const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Every [data-speed] inside the element moves at its own pace while the page scrolls.
export function useParallax() {
  const ref = useRef(null);
  useEffect(() => {
    if (still()) return undefined;
    const layers = [...ref.current.querySelectorAll('[data-speed]')];
    let frame = 0;
    const move = () => {
      frame = 0;
      for (const layer of layers) {
        const box = layer.parentElement.getBoundingClientRect();
        const from = box.top + box.height / 2 - window.innerHeight / 2;
        layer.style.translate = `0 ${(from * Number(layer.dataset.speed)).toFixed(1)}px`;
      }
    };
    const ask = () => { frame ||= requestAnimationFrame(move); };
    move();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', ask);
    };
  }, []);
  return ref;
}

// Blocks with [data-rise] come up once, when they first show.
export function useRise() {
  useEffect(() => {
    const items = document.querySelectorAll('[data-rise]');
    if (still() || !('IntersectionObserver' in window)) return undefined;
    const watch = new IntersectionObserver((seen) => {
      for (const one of seen) {
        if (one.isIntersecting) {
          one.target.classList.remove('waiting');
          watch.unobserve(one.target);
        }
      }
    }, { rootMargin: '0px 0px -8% 0px' });
    for (const item of items) {
      item.classList.add('waiting');
      watch.observe(item);
    }
    return () => watch.disconnect();
  }, []);
}
