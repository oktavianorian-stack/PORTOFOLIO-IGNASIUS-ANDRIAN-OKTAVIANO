import { useEffect, useRef, useState } from 'react';

export default function GlassLensCursor({ containerRef }) {
  const [pos, setPos] = useState({ x: -300, y: -300, visible: false });
  const targetRef = useRef({ x: -300, y: -300 });
  const currentRef = useRef({ x: -300, y: -300 });
  const visibleRef = useRef(false);
  const rafRef = useRef(null);

  const lensSize = 152;

  useEffect(() => {
    const container = containerRef?.current;
    if (!container) return;

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const inside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;

      targetRef.current = { x, y };
      if (!visibleRef.current && inside) {
        currentRef.current = { x, y };
      }
      visibleRef.current = inside;
      setPos((prev) => ({ ...prev, visible: inside }));
    };

    const handleMouseLeave = () => {
      visibleRef.current = false;
      setPos((prev) => ({ ...prev, visible: false }));
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);

    const animate = () => {
      currentRef.current.x += (targetRef.current.x - currentRef.current.x) * 0.22;
      currentRef.current.y += (targetRef.current.y - currentRef.current.y) * 0.22;

      setPos((prev) => ({
        ...prev,
        x: currentRef.current.x,
        y: currentRef.current.y,
      }));
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [containerRef]);

  if (!pos.visible) return null;

  const radius = lensSize / 2;

  return (
    <div
      className="glass-lens-cursor"
      aria-hidden="true"
      style={{
        width: lensSize,
        height: lensSize,
        transform: `translate3d(${pos.x - radius}px, ${pos.y - radius}px, 0)`,
      }}
    >
      <div className="glass-lens-specular" />
    </div>
  );
}
