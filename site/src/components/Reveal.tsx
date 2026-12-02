import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

interface Props {
  children: ReactNode;
  className?: string;
}

/** Fades children in the first time they scroll into view; respects reduced motion. */
export default function Reveal({ children, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const style: CSSProperties = visible
    ? { opacity: 1, transform: 'none', transition: 'opacity 600ms ease, transform 600ms ease' }
    : { opacity: 0, transform: 'translateY(12px)' };

  return (
    <div ref={ref} style={style} className={className}>
      {children}
    </div>
  );
}
