'use client'

import { useEffect, useRef } from 'react'
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'

interface AnimatedProgressBarProps {
  value: number
  color?: string
  className?: string
  showLabel?: boolean
}

export function AnimatedProgressBar({
  value,
  color = '#3d8bff',
  className = '',
  showLabel = true,
}: AnimatedProgressBarProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, { stiffness: 120, damping: 20 })
  const widthPercent = useTransform(springValue, [0, 100], ['0%', '100%'])

  useEffect(() => {
    if (isInView) {
      motionValue.set(value)
    }
  }, [isInView, motionValue, value])

  return (
    <div ref={ref} className={`space-y-1.5 ${className}`}>
      {showLabel && (
        <div className="flex items-center justify-between">
          <span className="text-xs text-text-muted">Progress</span>
          <ProgressCounter value={value} isInView={isInView} color={color} />
        </div>
      )}
      <div className="relative h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
        {/* Track glow */}
        <div className="absolute inset-0 rounded-full" style={{ background: `${color}15` }} />
        {/* Fill */}
        <motion.div
          className="absolute left-0 top-0 h-full rounded-full"
          style={{
            width: widthPercent,
            background: `linear-gradient(90deg, ${color}80, ${color})`,
            boxShadow: `0 0 8px ${color}60`,
          }}
        />
        {/* Shimmer effect */}
        <motion.div
          className="absolute inset-0 rounded-full opacity-0"
          style={{ width: widthPercent }}
          animate={{ opacity: [0, 0.6, 0] }}
          transition={{ duration: 1.5, delay: 0.5, repeat: Infinity, repeatDelay: 3 }}
        >
          <div
            className="h-full w-full rounded-full"
            style={{
              background: `linear-gradient(90deg, transparent 0%, ${color}80 50%, transparent 100%)`,
            }}
          />
        </motion.div>
      </div>
    </div>
  )
}

function ProgressCounter({
  value,
  isInView,
  color,
}: {
  value: number
  isInView: boolean
  color: string
}) {
  const motionValue = useMotionValue(0)
  const spring = useSpring(motionValue, { stiffness: 120, damping: 20 })

  useEffect(() => {
    if (isInView) motionValue.set(value)
  }, [isInView, motionValue, value])

  return (
    <motion.span className="text-xs font-mono font-semibold" style={{ color }}>
      {useTransform(spring, (v) => `${Math.round(v)}%`)}
    </motion.span>
  )
}
