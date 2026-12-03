'use client';
import React, { useMemo, type JSX } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

export type TextShimmerProps = {
  children: string;
  as?: React.ElementType;
  className?: string;
  duration?: number;
  spread?: number;
};

// Local edit: the registry colours were literal hex values (a grey, black and white highlight, and a hex for the clear
// edges) with a dark-mode pair. The base is --ink-2 and the passing highlight is --ink, so both themes come from the tokens.
// Under prefers-reduced-motion the label is plain --ink-2 text: no gradient, no travel. Use it only for a label
// that stands for live work (a word like "Working"); never for a title or a body line.
function TextShimmerComponent({
  children,
  as: Component = 'p',
  className,
  duration = 2,
  spread = 2,
}: TextShimmerProps) {
  const MotionComponent = motion.create(
    Component as keyof JSX.IntrinsicElements
  );
  const reduce = useReducedMotion();

  const dynamicSpread = useMemo(() => {
    return children.length * spread;
  }, [children, spread]);

  if (reduce) {
    const Plain = Component as React.ElementType;
    return <Plain className={cn('inline-block text-ink-2', className)}>{children}</Plain>;
  }

  return (
    <MotionComponent
      className={cn(
        'relative inline-block text-ink',
        className
      )}
      initial={{ opacity: 0.78 }}
      animate={{ opacity: 1 }}
      transition={{
        duration: Math.min(duration, 0.35),
        ease: 'easeOut',
      }}
    >
      {children}
    </MotionComponent>
  );
}

export const TextShimmer = React.memo(TextShimmerComponent);
