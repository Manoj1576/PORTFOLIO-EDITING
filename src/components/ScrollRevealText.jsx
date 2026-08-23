import React, { useEffect, useRef, useState } from 'react';

/**
 * Hook to trigger scroll reveal when an element enters the viewport.
 * Automatically resets when leaving viewport so animations replay EVERY TIME on scroll.
 */
export function useScrollReveal(options = {}) {
  const [isRevealed, setIsRevealed] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const threshold = options.threshold !== undefined ? options.threshold : 0.15;
    const rootMargin = options.rootMargin || '0px 0px -30px 0px';

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
        } else {
          // Reset when leaving viewport so animation replays every time
          setIsRevealed(false);
        }
      },
      {
        threshold,
        rootMargin,
      }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [options.threshold, options.rootMargin]);

  return [ref, isRevealed];
}

/**
 * Masked Line Reveal Component
 * Slides text upward from inside an overflow-hidden wrapper.
 */
export function MaskedLine({
  children,
  className = '',
  delay = 0,
  isRevealed = false,
  as: Component = 'span',
}) {
  return (
    <span className={`mask-line-wrapper ${className}`}>
      <Component
        style={{
          transitionDelay: isRevealed ? `${delay}ms` : '0ms',
        }}
        className={`mask-text-inner ${isRevealed ? 'is-revealed' : ''}`}
      >
        {children}
      </Component>
    </span>
  );
}

/**
 * Masked Inline Text Reveal
 */
export function MaskedInline({
  children,
  className = '',
  delay = 0,
  isRevealed = false,
}) {
  return (
    <span className="mask-inline-wrapper">
      <span
        style={{
          transitionDelay: isRevealed ? `${delay}ms` : '0ms',
        }}
        className={`mask-text-inner ${isRevealed ? 'is-revealed' : ''} ${className}`}
      >
        {children}
      </span>
    </span>
  );
}

/**
 * Masked Heading Block with Automatic Viewport Trigger
 */
export function ScrollRevealHeading({
  children,
  className = '',
  delay = 0,
  as = 'h2',
  threshold = 0.15,
}) {
  const [ref, isRevealed] = useScrollReveal({ threshold });
  const Tag = as;

  return (
    <Tag ref={ref} className={className}>
      <span className="mask-line-wrapper">
        <span
          style={{ transitionDelay: isRevealed ? `${delay}ms` : '0ms' }}
          className={`mask-text-inner ${isRevealed ? 'is-revealed' : ''}`}
        >
          {children}
        </span>
      </span>
    </Tag>
  );
}
