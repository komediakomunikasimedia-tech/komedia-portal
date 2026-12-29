"use client";

import React, { useEffect, useRef, useState } from "react";

/**
 * Viewport-driven fade-up / slide reveal using IntersectionObserver.
 * Animates only transform & opacity and respects prefers-reduced-motion.
 */
export function RevealOnScroll({
  children,
  className = "",
  delay = 0,
  y = 20,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -36px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`scroll-reveal ${className}`}
      data-visible={visible ? "true" : "false"}
      style={
        {
          "--reveal-delay": `${delay}ms`,
          "--reveal-y": `${y}px`,
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
}

/**
 * Word-by-word masked headline reveal for Hero stories.
 * Re-triggers smoothly when `animKey` changes (e.g. hero carousel switch).
 */
export function AnimatedWords({
  text,
  animKey,
  className = "",
  baseDelay = 80,
  step = 32,
}: {
  text: string;
  animKey?: string;
  className?: string;
  baseDelay?: number;
  step?: number;
}) {
  const words = text.split(/\s+/).filter(Boolean);

  return (
    <span key={animKey ?? text} className={className}>
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <span className="word-reveal-clip">
            <span
              className="word-reveal-inner"
              style={{
                animationDelay: `${baseDelay + Math.min(idx, 18) * step}ms`,
              }}
            >
              {word}
            </span>
          </span>
          {idx < words.length - 1 ? " " : null}
        </React.Fragment>
      ))}
    </span>
  );
}

/**
 * Pull-quote entrance wrapper that pops the quotation badge when entering viewport.
 */
export function QuoteReveal({
  children,
  className = "",
  ariaLabel = "Kutipan Sorotan",
}: {
  children: React.ReactNode;
  className?: string;
  ariaLabel?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      ref={ref}
      aria-label={ariaLabel}
      data-visible={visible ? "true" : "false"}
      className={`quote-reveal ${className}`}
    >
      {children}
    </aside>
  );
}
