import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

function Counter({ target, suffix = '+' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          let current = 0;
          const inc = target / 80;
          const step = () => {
            current += inc;
            if (current < target) {
              setCount(Math.ceil(current));
              requestAnimationFrame(step);
            } else {
              setCount(target);
            }
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <h2 ref={ref}>
      {count}
      {suffix}
    </h2>
  );
}

export default function Stats() {
  return (
    <motion.section
      id="stats"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="stats-grid stats-grid-3">
        <div className="stat-item">
          <Counter target={70} />
          <p className="font-space">Projects Delivered</p>
        </div>
        <div className="stat-item">
          <Counter target={2} suffix="" />
          <p className="font-space">Founders</p>
        </div>
        <div className="stat-item">
          <h2>100%</h2>
          <p className="font-space">Client Satisfaction</p>
        </div>
      </div>
    </motion.section>
  );
}
