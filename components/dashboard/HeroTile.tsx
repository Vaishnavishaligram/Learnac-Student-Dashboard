"use client";

import { motion } from "framer-motion";
import { Flame, TrendingUp, Clock, Target } from "lucide-react";
import { getGreeting } from "@/lib/utils";

const stats = [
  { label: "Day Streak", value: "24", icon: Flame, color: "#F59E0B" },
  { label: "Hours Today", value: "3.5", icon: Clock, color: "#00D4FF" },
  { label: "Weekly Goal", value: "87%", icon: Target, color: "#10B981" },
  { label: "Rank", value: "#42", icon: TrendingUp, color: "#7C3AED" },
];

export function HeroTile() {
  const greeting = getGreeting();

  return (
    <article className="relative col-span-full lg:col-span-2 overflow-hidden rounded-2xl border border-[#1E2A3A] bg-[#0D1117] noise-overlay">
      {/* Gradient mesh background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-20 -left-20 w-72 h-72 rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, #00D4FF 0%, transparent 70%)", filter: "blur(40px)" }}
        />
        <div
          className="absolute -bottom-20 right-0 w-72 h-72 rounded-full opacity-15"
          style={{ background: "radial-gradient(circle, #7C3AED 0%, transparent 70%)", filter: "blur(40px)" }}
        />
        {/* Grid overlay */}
        <div className="absolute inset-0 grid-bg opacity-50" />
      </div>

      <div className="relative z-10 p-6 lg:p-8">
        {/* Greeting section */}
        <div className="mb-6">
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-sm text-[#4A6280] mb-1 uppercase tracking-widest"
            style={{ fontFamily: "'DM Mono', monospace" }}
          >
            {greeting}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, type: "spring", stiffness: 300 }}
            className="text-3xl lg:text-4xl font-bold text-[#E8EFF8] leading-tight"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Welcome back,{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: "linear-gradient(135deg, #00D4FF, #7C3AED)" }}
            >
              Alex
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[#8BA0BC] mt-2 text-sm"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            You have 4 courses in progress. Keep up the great momentum!
          </motion.p>
        </div>

        {/* Streak highlight */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.25, type: "spring", stiffness: 300 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#F59E0B]/30 bg-[#F59E0B]/10 mb-6"
        >
          <Flame size={16} className="text-[#F59E0B] animate-pulse" />
          <span className="text-sm font-semibold text-[#F59E0B]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            24-day learning streak
          </span>
          <span className="text-xs text-[#8BA0BC]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            — Personal best!
          </span>
        </motion.div>

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.07, type: "spring", stiffness: 300 }}
                className="relative overflow-hidden rounded-xl border border-[#1E2A3A] bg-[#111820] p-3"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: `${stat.color}15` }}
                  >
                    <Icon size={14} style={{ color: stat.color }} />
                  </div>
                  <span className="text-xs text-[#4A6280]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                    {stat.label}
                  </span>
                </div>
                <p
                  className="text-xl font-bold"
                  style={{ color: stat.color, fontFamily: "'Syne', sans-serif" }}
                >
                  {stat.value}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </article>
  );
}
