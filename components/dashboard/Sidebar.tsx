"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  BookOpen,
  BarChart3,
  Award,
  Settings,
  ChevronLeft,
  ChevronRight,
  Zap,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, href: "#" },
  { id: "courses", label: "My Courses", icon: BookOpen, href: "#" },
  { id: "progress", label: "Progress", icon: BarChart3, href: "#" },
  { id: "achievements", label: "Achievements", icon: Award, href: "#" },
  { id: "settings", label: "Settings", icon: Settings, href: "#" },
];

interface SidebarProps {
  activeId?: string;
}

export function Sidebar({ activeId = "dashboard" }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [active, setActive] = useState(activeId);

  return (
    <motion.nav
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="relative hidden md:flex flex-col h-full bg-[#0D1117] border-r border-[#1E2A3A] overflow-hidden flex-shrink-0"
      style={{ willChange: "width" }}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-[#1E2A3A]">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00D4FF] to-[#7C3AED] flex items-center justify-center flex-shrink-0">
          <Zap size={14} className="text-white" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.15 }}
              className="font-display font-700 text-sm text-[#E8EFF8] whitespace-nowrap overflow-hidden"
              style={{ fontFamily: "'Syne', sans-serif", fontWeight: 700 }}
            >
              LearnArc
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Nav items */}
      <nav className="flex-1 py-4 px-2 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <div key={item.id} className="relative">
              {isActive && (
                <motion.div
                  layoutId="nav-highlight"
                  className="absolute inset-0 bg-gradient-to-r from-[#00D4FF]/10 to-[#7C3AED]/10 rounded-lg border border-[#00D4FF]/20"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <button
                onClick={() => setActive(item.id)}
                className={cn(
                  "relative w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors duration-150 z-10",
                  isActive
                    ? "text-[#00D4FF]"
                    : "text-[#4A6280] hover:text-[#8BA0BC]"
                )}
                title={collapsed ? item.label : undefined}
              >
                <Icon size={18} className="flex-shrink-0" />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.1 }}
                      className="text-sm font-medium whitespace-nowrap overflow-hidden"
                      style={{ fontFamily: "'DM Sans', sans-serif" }}
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          );
        })}
      </nav>

      {/* User profile at bottom */}
      <div className="px-2 pb-4 border-t border-[#1E2A3A] pt-4">
        <div className="flex items-center gap-3 px-3 py-2.5">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#7C3AED] to-[#00D4FF] flex items-center justify-center flex-shrink-0">
            <User size={14} className="text-white" />
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.1 }}
                className="overflow-hidden"
              >
                <p className="text-xs font-medium text-[#E8EFF8] whitespace-nowrap" style={{ fontFamily: "'DM Sans', sans-serif" }}>Alex Chen</p>
                <p className="text-xs text-[#4A6280] whitespace-nowrap" style={{ fontFamily: "'DM Sans', sans-serif" }}>Pro Member</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute top-5 -right-3 w-6 h-6 bg-[#141C25] border border-[#243044] rounded-full flex items-center justify-center text-[#4A6280] hover:text-[#E8EFF8] hover:border-[#00D4FF] transition-colors z-20"
      >
        {collapsed ? <ChevronRight size={12} /> : <ChevronLeft size={12} />}
      </button>
    </motion.nav>
  );
}

export function MobileNav() {
  const [active, setActive] = useState("dashboard");
  const mobileItems = navItems.slice(0, 5);

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#0D1117]/95 backdrop-blur-xl border-t border-[#1E2A3A]">
      <div className="flex items-center justify-around px-4 py-2">
        {mobileItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className="relative flex flex-col items-center gap-1 px-3 py-2 min-w-[48px]"
            >
              {isActive && (
                <motion.div
                  layoutId="mobile-nav-highlight"
                  className="absolute inset-0 bg-[#00D4FF]/10 rounded-xl"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <Icon
                size={20}
                className={cn(
                  "transition-colors",
                  isActive ? "text-[#00D4FF]" : "text-[#4A6280]"
                )}
              />
              <span
                className={cn(
                  "text-[10px] font-medium transition-colors",
                  isActive ? "text-[#00D4FF]" : "text-[#4A6280]"
                )}
                style={{ fontFamily: "'DM Sans', sans-serif" }}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
