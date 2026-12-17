import { useEffect } from 'react';
import '../styles/site-animations.css';

const CARDS = '.standard-block, .leader-card, .office-card, .service-detail-card, .preview-card, .channel-card, .vm-card, .tech-group-card, .form-card';
const TARGETS = `${CARDS}, main h2, main .lead, main section img, .process-detail-panel, .capability-subitem`;

export default function SiteAnimations() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const seen = new WeakSet();

    const show = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        const el = e.target;
        show.unobserve(el);
        el.classList.remove('anim-wait');
        const isCard = el.matches(CARDS);
        el.animate(
          [
            { opacity: 0, translate: isCard ? '0 40px' : '0 24px', scale: 1 },
            { opacity: 1, translate: '0 0', scale: 1 }
          ],
          { duration: 800, delay: i * 110, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' }
        );
      });
    }, { threshold: 0.1 });

    // Also picks up content added after a page change or filter click
    const scan = () => document.querySelectorAll(TARGETS).forEach((el) => {
      if (seen.has(el) || el.closest('.hero__content')) return;
      seen.add(el);
      el.classList.add('anim-wait');
      show.observe(el);
    });
    scan();
    const changes = new MutationObserver(scan);
    changes.observe(document.body, { childList: true, subtree: true });

    return () => {
      show.disconnect();
      changes.disconnect();
      document.querySelectorAll('.anim-wait').forEach((el) => el.classList.remove('anim-wait'));
    };
  }, []);

  return null;
}
