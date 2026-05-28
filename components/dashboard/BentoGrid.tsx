"use client";

import { motion } from "framer-motion";
import { Sidebar, MobileNav } from "./Sidebar";
import { HeroTile } from "./HeroTile";
import { ActivityTile } from "./ActivityTile";
import { AchievementsTile, QuickStatsTile, RecommendedTile } from "./StatsTile";

interface BentoGridProps {
  children: React.ReactNode;
}

export function BentoGrid({ children }: BentoGridProps) {
  return (
    <div className="flex h-screen overflow-hidden bg-[#080B0F]">
      <Sidebar />

      <main className="flex-1 overflow-y-auto overflow-x-hidden pb-20 md:pb-0">
        {/* Ambient glow at top */}
        <div
          className="fixed top-0 left-1/2 -translate-x-1/2 w-96 h-40 pointer-events-none z-0"
          style={{
            background: "radial-gradient(ellipse, rgba(0,212,255,0.06) 0%, transparent 70%)",
            filter: "blur(20px)",
          }}
        />

        <div className="relative z-10 p-4 lg:p-6 grid gap-3 lg:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {/* Row 1: Hero (spans 2 cols) + Quick Stats + Recommended */}
          <HeroTile />
          <QuickStatsTile />
          <RecommendedTile />

          {/* Row 2: Course tiles (4 dynamic) */}
          <motion.section
            className="col-span-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex items-center gap-3 mb-3">
              <h2
                className="text-xs uppercase tracking-widest text-[#4A6280] font-medium"
                style={{ fontFamily: "'DM Mono', monospace" }}
              >
                Active Courses
              </h2>
              <div className="h-px flex-1 bg-gradient-to-r from-[#1E2A3A] to-transparent" />
            </div>
            <div className="grid gap-3 lg:gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {children}
            </div>
          </motion.section>

          {/* Row 3: Activity + Achievements */}
          <ActivityTile />
          <AchievementsTile />
        </div>
      </main>

      <MobileNav />
    </div>
  );
}
