import React, { useEffect, useRef } from 'react';

/**
 * SpatialScene Component
 * Wraps children in a 3D spatial camera environment.
 * Single requestAnimationFrame controller drives the virtual camera depth on scroll.
 */
export default function SpatialScene({ children, className = '' }) {
  const containerRef = useRef(null);

  useEffect(() => {
    let animId;
    let targetScroll = window.scrollY;
    let currentScroll = window.scrollY;

    const handleScroll = () => {
      targetScroll = window.scrollY;
    };

    const updateLoop = () => {
      // Smooth interpolation (lerp)
      currentScroll += (targetScroll - currentScroll) * 0.08;

      if (containerRef.current) {
        // Expose scroll offset as CSS custom property for high-performance GPU transforms
        containerRef.current.style.setProperty('--spatial-scroll', `${currentScroll}px`);
      }

      animId = requestAnimationFrame(updateLoop);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    animId = requestAnimationFrame(updateLoop);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`spatial-viewport relative w-full overflow-hidden ${className}`}
      style={{
        transformStyle: 'preserve-3d',
      }}
    >
      {children}
    </div>
  );
}

/**
 * SpatialSection Component
 * Individual 3D exhibition room with layer depth separation.
 */
export function SpatialSection({ id, children, className = '', depth = 0 }) {
  const sectionRef = useRef(null);

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`relative preserve-3d transition-transform duration-700 ease-out ${className}`}
      style={{
        transform: `translateZ(${depth}px)`,
        transformStyle: 'preserve-3d',
      }}
    >
      {children}
    </section>
  );
}
