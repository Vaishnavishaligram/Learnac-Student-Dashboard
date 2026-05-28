'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  BookOpen,
  Trophy,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  Zap,
  User,
  Bell,
  HelpCircle,
} from 'lucide-react'
import { cn } from '@/lib/utils'

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
  { id: 'courses', label: 'My Courses', icon: BookOpen, href: '/dashboard/courses' },
  { id: 'achievements', label: 'Achievements', icon: Trophy, href: '/dashboard/achievements' },
  { id: 'analytics', label: 'Analytics', icon: BarChart3, href: '/dashboard/analytics' },
]

const BOTTOM_ITEMS = [
  { id: 'notifications', label: 'Notifications', icon: Bell, href: '/dashboard/notifications' },
  { id: 'help', label: 'Help', icon: HelpCircle, href: '/dashboard/help' },
  { id: 'settings', label: 'Settings', icon: Settings, href: '/dashboard/settings' },
]

interface SidebarProps {
  className?: string
}

export function Sidebar({ className }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false)
  const [activeId, setActiveId] = useState('dashboard')

  return (
    <motion.nav
      className={cn(
        'relative flex flex-col h-full bg-surface border-r border-border',
        'transition-all duration-300 ease-in-out',
        collapsed ? 'w-16' : 'w-60',
        className
      )}
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      {/* Subtle inner glow top */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-border-bright to-transparent" />

      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-border">
        <div className="relative flex-shrink-0 w-8 h-8 rounded-lg bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center shadow-glow-blue">
          <Zap size={16} className="text-white" />
          <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-accent-blue to-accent-purple opacity-40 blur-sm" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden whitespace-nowrap"
            >
              <span className="font-display text-sm font-bold text-text-primary tracking-wide">
                LearnFlow
              </span>
              <span className="block text-[10px] text-text-muted font-mono tracking-widest uppercase">
                Academy
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Main nav */}
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
        <AnimatePresence>
          {!collapsed && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="px-3 mb-3 text-[10px] font-mono uppercase tracking-widest text-text-muted"
            >
              Main Menu
            </motion.p>
          )}
        </AnimatePresence>

        {NAV_ITEMS.map((item) => (
          <NavItem
            key={item.id}
            item={item}
            isActive={activeId === item.id}
            collapsed={collapsed}
            onClick={() => setActiveId(item.id)}
          />
        ))}

        <div className="my-4 border-t border-border" />

        {BOTTOM_ITEMS.map((item) => (
          <NavItem
            key={item.id}
            item={item}
            isActive={activeId === item.id}
            collapsed={collapsed}
            onClick={() => setActiveId(item.id)}
          />
        ))}
      </nav>

      {/* User Profile */}
      <div className="border-t border-border p-3">
        <button className="flex items-center gap-3 w-full rounded-lg p-2 hover:bg-surface-2 transition-colors group">
          <div className="relative flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-accent-cyan to-accent-blue flex items-center justify-center">
            <User size={14} className="text-white" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden text-left"
              >
                <p className="text-sm font-medium text-text-primary whitespace-nowrap">Alex Chen</p>
                <p className="text-xs text-text-muted whitespace-nowrap">Level 12 · Pro</p>
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className={cn(
          'absolute -right-3 top-20 z-10',
          'w-6 h-6 rounded-full border border-border bg-surface-2',
          'flex items-center justify-center',
          'hover:border-border-bright hover:bg-surface-3 transition-colors',
          'shadow-md'
        )}
      >
        {collapsed ? (
          <ChevronRight size={12} className="text-text-secondary" />
        ) : (
          <ChevronLeft size={12} className="text-text-secondary" />
        )}
      </button>
    </motion.nav>
  )
}

// Individual nav item with layoutId highlight
interface NavItemProps {
  item: { id: string; label: string; icon: React.ElementType; href: string }
  isActive: boolean
  collapsed: boolean
  onClick: () => void
}

function NavItem({ item, isActive, collapsed, onClick }: NavItemProps) {
  const Icon = item.icon

  return (
    <motion.button
      onClick={onClick}
      className={cn(
        'relative flex items-center gap-3 w-full rounded-lg px-3 py-2.5',
        'text-sm font-medium transition-colors',
        isActive ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary',
        collapsed ? 'justify-center' : ''
      )}
      whileHover={{ x: collapsed ? 0 : 2 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      {/* Active background with layoutId for smooth transitions */}
      {isActive && (
        <motion.div
          layoutId="sidebar-active-bg"
          className="absolute inset-0 rounded-lg bg-gradient-to-r from-accent-blue/15 to-accent-purple/10 border border-accent-blue/20"
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        />
      )}

      {/* Active left border accent */}
      {isActive && (
        <motion.div
          layoutId="sidebar-active-border"
          className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 rounded-full bg-accent-blue"
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        />
      )}

      <Icon
        size={18}
        className={cn(
          'relative z-10 flex-shrink-0 transition-colors',
          isActive ? 'text-accent-blue' : 'text-text-muted'
        )}
      />

      <AnimatePresence>
        {!collapsed && (
          <motion.span
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 'auto' }}
            exit={{ opacity: 0, width: 0 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 overflow-hidden whitespace-nowrap"
          >
            {item.label}
          </motion.span>
        )}
      </AnimatePresence>

      {/* Tooltip when collapsed */}
      {collapsed && (
        <div className="absolute left-full ml-2 px-2 py-1 rounded-md bg-surface-3 border border-border text-xs text-text-primary whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none">
          {item.label}
        </div>
      )}
    </motion.button>
  )
}
