'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { LayoutDashboard, BookOpen, Trophy, BarChart3, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'

const MOBILE_NAV = [
  { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
  { id: 'courses', label: 'Courses', icon: BookOpen },
  { id: 'achievements', label: 'Awards', icon: Trophy },
  { id: 'analytics', label: 'Stats', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
]

export function MobileNav() {
  const [activeId, setActiveId] = useState('dashboard')

  return (
    <motion.nav
      className="fixed bottom-0 inset-x-0 z-50 flex items-center justify-around h-16 bg-surface/95 backdrop-blur-xl border-t border-border md:hidden"
      initial={{ y: 80 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30, delay: 0.3 }}
    >
      {MOBILE_NAV.map((item) => {
        const Icon = item.icon
        const isActive = activeId === item.id

        return (
          <button
            key={item.id}
            onClick={() => setActiveId(item.id)}
            className="relative flex flex-col items-center gap-1 px-3 py-2"
          >
            {isActive && (
              <motion.div
                layoutId="mobile-active-bg"
                className="absolute inset-0 rounded-xl bg-accent-blue/10"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <Icon
              size={20}
              className={cn(
                'relative z-10 transition-colors',
                isActive ? 'text-accent-blue' : 'text-text-muted'
              )}
            />
            <span
              className={cn(
                'relative z-10 text-[10px] font-medium transition-colors',
                isActive ? 'text-accent-blue' : 'text-text-muted'
              )}
            >
              {item.label}
            </span>
          </button>
        )
      })}
    </motion.nav>
  )
}
