import { useEffect, useRef } from 'react';
import './CustomCursor.css';

export default function CustomCursor() {
  const cursorRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    let posX = 0;
    let posY = 0;
    let mouseX = 0;
    let mouseY = 0;
    let isAnimating = false;
    let animationFrameId = null;

    const render = () => {
      const dx = mouseX - posX;
      const dy = mouseY - posY;

      posX += dx * 0.15;
      posY += dy * 0.15;

      // translate3d uses the GPU compositor — no layout/paint triggered
      cursor.style.transform = `translate3d(${posX - 10}px, ${posY - 10}px, 0)`;

      // Keep animating if the difference is still noticeable (more than 0.1px)
      if (Math.abs(dx) > 0.1 || Math.abs(dy) > 0.1) {
        animationFrameId = requestAnimationFrame(render);
      } else {
        isAnimating = false;
      }
    };

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isAnimating) {
        isAnimating = true;
        animationFrameId = requestAnimationFrame(render);
      }
    };

    const onMouseOver = (e) => {
      const target = e.target;
      if (!target) return;

      const isHoverable =
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        (target.classList && target.classList.contains('portfolio-card')) ||
        (target.closest && target.closest('.portfolio-card'));

      if (isHoverable) {
        cursor.classList.add('hovering');
      } else {
        cursor.classList.remove('hovering');
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseover', onMouseOver, { passive: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return <div ref={cursorRef} className="custom-cursor" />;
}
