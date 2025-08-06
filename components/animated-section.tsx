"use client"

import { useRef, useEffect, useState } from 'react'
import { cn } from '@/lib/utils' // Assuming you have a cn utility for Tailwind classes

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  threshold?: number; // How much of the element must be visible to trigger
  rootMargin?: string; // Margin around the root (viewport)
}

export default function AnimatedSection({ children, className, threshold = 0.1, rootMargin = '0px' }: AnimatedSectionProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          // Optionally, unobserve after it's in view if you only want it to animate once
          observer.unobserve(entry.target)
        }
      },
      {
        threshold,
        rootMargin,
      }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [threshold, rootMargin])

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-700 ease-in", // Base transition
        isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8", // Animation states
        className
      )}
    >
      {children}
    </div>
  )
}
