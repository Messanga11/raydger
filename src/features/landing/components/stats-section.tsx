"use client";

import { useEffect, useRef, useState } from "react";

export function StatsSection() {
  return (
    <section className="border-y border-surface-border">
      <div className="mx-auto max-w-[1200px] px-5 md:px-[120px] py-16">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-8">
          <CountUpStat target={2} label="Adobe apps bridged" />
          <div className="hidden sm:block w-px h-[100px] bg-surface-border" />
          <CountUpStat target={9} label="Feature panels" />
          <div className="hidden sm:block w-px h-[100px] bg-surface-border" />
          <CountUpStat target={0} label="Cloud dependency" />
          <div className="hidden sm:block w-px h-[100px] bg-surface-border" />
          <StaticStat value="∞" label="Time saved" />
        </div>
      </div>
    </section>
  );
}

function CountUpStat({ target, label }: { target: number; label: string }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          animateCount(target);
        }
      },
      { threshold: 0.5 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, hasAnimated]);

  function animateCount(to: number) {
    if (to === 0) {
      setCount(0);
      return;
    }
    const duration = 1500;
    const steps = 30;
    const increment = to / steps;
    let current = 0;
    const interval = setInterval(() => {
      current += increment;
      if (current >= to) {
        setCount(to);
        clearInterval(interval);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);
  }

  return (
    <div ref={ref} className="flex flex-col items-center text-center">
      <span className="font-heading text-5xl font-bold leading-[62px] text-primary">
        {count}
      </span>
      <span className="font-satoshi text-lg font-normal leading-7 text-[#DCDCDC]">
        {label}
      </span>
    </div>
  );
}

function StaticStat({ value, label }: { value: string; label: string }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.5 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="flex flex-col items-center text-center">
      <span
        className={`font-heading text-5xl font-bold leading-[62px] text-primary transition-all duration-700 ${visible ? "opacity-100 scale-100" : "opacity-0 scale-50"}`}
      >
        {value}
      </span>
      <span className="font-satoshi text-lg font-normal leading-7 text-[#DCDCDC]">
        {label}
      </span>
    </div>
  );
}
