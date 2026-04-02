"use client";

import React, { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}

export function TiltCard({ children, className = "", intensity = 20 }: TiltCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 60, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 60, damping: 20 });

  // Map mouse position to degree values (-1 to 1 ranges converted to angles)
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [intensity, -intensity]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-intensity, intensity]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`relative rounded-xl border border-black/5 dark:border-white/5 bg-gradient-to-br from-white to-slate-50 dark:from-[#111] dark:to-[#0a0a0a] p-10 perspective-1000 ${className}`}
    >
      <div
        style={{
          transform: "translateZ(30px)", // Pop the content forward dynamically
          transformStyle: "preserve-3d",
        }}
        className="h-full w-full"
      >
        {children}
      </div>

      {/* Gloss/Glare Effect mapped to cursor */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-xl transition-opacity duration-300 dark:block hidden"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              600px circle at ${useTransform(x, [-0.5, 0.5], [0, 100])}% ${useTransform(y, [-0.5, 0.5], [0, 100])}%,
              rgba(255,255,255,0.07),
              transparent 40%
            )
          `,
        }}
      />
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-xl transition-opacity duration-300 block dark:hidden"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              600px circle at ${useTransform(x, [-0.5, 0.5], [0, 100])}% ${useTransform(y, [-0.5, 0.5], [0, 100])}%,
              rgba(0,0,0,0.05),
              transparent 40%
            )
          `,
        }}
      />
    </motion.div>
  );
}
