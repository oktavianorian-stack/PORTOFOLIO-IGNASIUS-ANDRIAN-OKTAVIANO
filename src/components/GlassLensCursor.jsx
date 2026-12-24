import { useEffect, useRef, useState } from 'react';

export default function GlassLensCursor({ containerRef, imageSrc = '/images/hero-workbench.jpg' }) {
  const [pos, setPos] = useState({ x: -300, y: -300, visible: false });
  const [containerSize, setContainerSize] = useState({ width: 1440, height: 900 });
  const targetRef = useRef({ x: -300, y: -300 });
  const currentRef = useRef({ x: -300, y: -300 });
  const rafRef = useRef(null);

  const lensSize = 156;
  const zoom = 1.48;

  useEffect(() => {
    const container = containerRef?.current;
    if (!container) return;

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      setContainerSize({ width: rect.width, height: rect.height });
    };
    updateSize();
    window.addEventListener('resize', updateSize);

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const inside = x >= 0 && y >= 0 && x <= rect.width && y <= rect.height;

      targetRef.current = { x, y };
      if (!pos.visible && inside) {
        currentRef.current = { x, y };
      }
      setPos((prev) => ({ ...prev, visible: inside }));
    };

    const handleMouseLeave = () => {
      setPos((prev) => ({ ...prev, visible: false }));
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);

    const animate = () => {
      currentRef.current.x += (targetRef.current.x - currentRef.current.x) * 0.18;
      currentRef.current.y += (targetRef.current.y - currentRef.current.y) * 0.18;

      setPos((prev) => ({
        ...prev,
        x: currentRef.current.x,
        y: currentRef.current.y,
      }));
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', updateSize);
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [containerRef]);

  if (!pos.visible) return null;

  const radius = lensSize / 2;
  const imgRatio = 16 / 9;
  const containerRatio = containerSize.width / Math.max(containerSize.height, 1);

  let renderedW, renderedH, offsetX, offsetY;
  if (containerRatio > imgRatio) {
    renderedW = containerSize.width;
    renderedH = containerSize.width / imgRatio;
    offsetX = 0;
    offsetY = (containerSize.height - renderedH) / 2;
  } else {
    renderedH = containerSize.height;
    renderedW = containerSize.height * imgRatio;
    offsetX = (containerSize.width - renderedW) / 2;
    offsetY = 0;
  }

  const bgPosX = -((pos.x - offsetX) * zoom - radius);
  const bgPosY = -((pos.y - offsetY) * zoom - radius);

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
      {/* Magnified & Refracted Layer */}
      <div
        className="glass-lens-refraction"
        style={{
          backgroundImage: `url(${imageSrc})`,
          backgroundSize: `${renderedW * zoom}px ${renderedH * zoom}px`,
          backgroundPosition: `${bgPosX}px ${bgPosY}px`,
        }}
      />
      {/* Optical Chromatic Rim & Specular Glass Dome Highlight */}
      <div className="glass-lens-specular" />
    </div>
  );
}
