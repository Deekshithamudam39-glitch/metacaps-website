import { useEffect } from 'react';
import '../styles/mouse-effects.css';

const CARDS = '.standard-block, .leader-card, .office-card, .service-detail-card, .channel-card, .vm-card, .tech-group-card';

export default function MouseEffects() {
  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)');
    if (!canHover.matches) return;

    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    document.body.appendChild(glow);
    let card = null;

    const reset = () => {
      if (card) card.style.rotate = '';
      card = null;
    };

    const move = (e) => {
      glow.style.translate = `${e.clientX}px ${e.clientY}px`;
      glow.style.opacity = 1;

      const next = e.target.closest?.(CARDS);
      if (next !== card) reset();
      if (!next) return;
      card = next;

      const box = card.getBoundingClientRect();
      const x = (e.clientX - box.left) / box.width - 0.5;
      const y = (e.clientY - box.top) / box.height - 0.5;
      card.parentElement.style.perspective = '900px';
      card.style.rotate = `${-y} ${x} 0 ${Math.hypot(x, y) * 14}deg`;
      card.style.setProperty('--mx', `${e.clientX - box.left}px`);
      card.style.setProperty('--my', `${e.clientY - box.top}px`);
    };

    const leave = () => { glow.style.opacity = 0; reset(); };

    window.addEventListener('pointermove', move);
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
      reset();
      glow.remove();
    };
  }, []);

  return null;
}
