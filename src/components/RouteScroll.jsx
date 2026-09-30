import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const RouteScroll = () => {
  const location = useLocation();
  const scrollKey = location.hash ? location.key : location.pathname;

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (!location.hash) {
        window.scrollTo({ top: 0, behavior: 'instant' });
        return;
      }

      const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (!target) return;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reducedMotion ? 'instant' : 'smooth', block: 'start' });
      const focusTarget = target.querySelector('[data-posts-slider]') || target;
      if (!focusTarget.hasAttribute('tabindex')) focusTarget.setAttribute('tabindex', '-1');
      focusTarget.focus({ preventScroll: true });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname, location.hash, scrollKey]);

  return null;
};

export default RouteScroll;
