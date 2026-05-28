"use client";

import { motion } from "framer-motion";
import { Trophy, BookMarked, Sparkles } from "lucide-react";

const achievements = [
  { label: "First Course", icon: "🎓", earned: true },
  { label: "Week Warrior", icon: "⚔️", earned: true },
  { label: "Speed Learner", icon: "⚡", earned: true },
  { label: "Night Owl", icon: "🦉", earned: false },
  { label: "Top 10%", icon: "🏆", earned: false },
  { label: "Completionist", icon: "💎", earned: false },
];

export function AchievementsTile() {
  return (
    <article className="relative overflow-hidden rounded-2xl border border-[#1E2A3A] bg-[#0D1117] noise-overlay">
      <div
        className="absolute top-0 right-0 w-32 h-32 opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(circle, #F59E0B 0%, transparent 70%)", filter: "blur(25px)" }}
      />
      <div className="relative z-10 p-5">
        <div className="flex items-center gap-2 mb-4">
          <Trophy size={16} className="text-[#F59E0B]" />
          <h2
            className="text-sm font-semibold text-[#E8EFF8]"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Achievements
          </h2>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {achievements.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + i * 0.08, type: "spring", stiffness: 300 }}
              className="flex flex-col items-center gap-1.5 p-2.5 rounded-xl border transition-all"
              style={{
                borderColor: item.earned ? "#F59E0B30" : "#1E2A3A",
                background: item.earned ? "#F59E0B08" : "transparent",
                opacity: item.earned ? 1 : 0.35,
              }}
            >
              <span className="text-xl">{item.icon}</span>
              <span
                className="text-[9px] text-center leading-tight"
                style={{
                  color: item.earned ? "#F59E0B" : "#4A6280",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </article>
  );
}

export function QuickStatsTile() {
  const stats = [
    { label: "Courses Enrolled", value: "7", delta: "+2 this month" },
    { label: "Certificates", value: "3", delta: "All-time" },
    { label: "Quizzes Passed", value: "41", delta: "+8 this week" },
  ];

  return (
    <article className="relative overflow-hidden rounded-2xl border border-[#1E2A3A] bg-[#0D1117] noise-overlay">
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at bottom right, #7C3AED 0%, transparent 60%)" }}
      />
      <div className="relative z-10 p-5">
        <div className="flex items-center gap-2 mb-4">
          <BookMarked size={16} className="text-[#7C3AED]" />
          <h2
            className="text-sm font-semibold text-[#E8EFF8]"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Your Stats
          </h2>
        </div>
        <div className="space-y-3">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="flex items-center justify-between"
            >
              <div>
                <p className="text-xs text-[#4A6280]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                  {stat.label}
                </p>
                <p className="text-xs text-[#8BA0BC]" style={{ fontFamily: "'DM Mono', monospace" }}>
                  {stat.delta}
                </p>
              </div>
              <span
                className="text-2xl font-bold text-[#7C3AED]"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                {stat.value}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </article>
  );
}

export function RecommendedTile() {
  return (
    <article className="relative overflow-hidden rounded-2xl border border-[#1E2A3A] bg-[#0D1117] noise-overlay">
      <div
        className="absolute inset-0 opacity-8 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at top, #10B981 0%, transparent 60%)" }}
      />
      <div className="relative z-10 p-5">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles size={16} className="text-[#10B981]" />
          <h2
            className="text-sm font-semibold text-[#E8EFF8]"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            Up Next
          </h2>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="p-3 rounded-xl border border-[#10B981]/20 bg-[#10B981]/8"
        >
          <p
            className="text-xs font-semibold text-[#E8EFF8] mb-1"
            style={{ fontFamily: "'Syne', sans-serif" }}
          >
            GraphQL Fundamentals
          </p>
          <p
            className="text-xs text-[#8BA0BC] mb-3"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Recommended based on your React progress
          </p>
          <button
            className="text-xs font-medium text-[#10B981] hover:text-[#34D399] transition-colors"
            style={{ fontFamily: "'DM Sans', sans-serif" }}
          >
            Start Learning →
          </button>
        </motion.div>
      </div>
    </article>
  );
}
