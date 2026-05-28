"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";
import { Activity } from "lucide-react";
import { generateActivityData } from "@/lib/utils";

const LEVEL_COLORS = [
  "bg-[#1A2332]",
  "bg-[#0EA5E9]/30",
  "bg-[#0EA5E9]/50",
  "bg-[#00D4FF]/70",
  "bg-[#00D4FF]",
];

export function ActivityTile() {
  const activityData = useMemo(() => generateActivityData(), []);
  const weeks = useMemo(() => {
    const result: typeof activityData[] = [];
    for (let i = 0; i < activityData.length; i += 7) {
      result.push(activityData.slice(i, i + 7));
    }
    return result.slice(-26); // Last 26 weeks
  }, [activityData]);

  const totalContributions = activityData.filter(d => d.count > 0).length;
  const currentStreak = 24;

  return (
    <article className="relative overflow-hidden rounded-2xl border border-[#1E2A3A] bg-[#0D1117] noise-overlay col-span-full lg:col-span-2">
      {/* Subtle background glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2/3 h-32 opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(ellipse, #00D4FF 0%, transparent 70%)", filter: "blur(30px)" }}
      />

      <div className="relative z-10 p-6">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#00D4FF]/10 border border-[#00D4FF]/20 flex items-center justify-center">
              <Activity size={16} className="text-[#00D4FF]" />
            </div>
            <div>
              <h2
                className="text-sm font-semibold text-[#E8EFF8]"
                style={{ fontFamily: "'Syne', sans-serif" }}
              >
                Learning Activity
              </h2>
              <p className="text-xs text-[#4A6280]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
                {totalContributions} active days this year
              </p>
            </div>
          </div>
          <div
            className="px-3 py-1.5 rounded-full text-xs font-medium border"
            style={{
              background: "#F59E0B12",
              borderColor: "#F59E0B30",
              color: "#F59E0B",
              fontFamily: "'DM Mono', monospace",
            }}
          >
            🔥 {currentStreak} day streak
          </div>
        </div>

        {/* Contribution graph */}
        <div className="overflow-x-auto pb-2">
          <div className="flex gap-1 min-w-max">
            {weeks.map((week, wIndex) => (
              <div key={wIndex} className="flex flex-col gap-1">
                {week.map((day, dIndex) => (
                  <motion.div
                    key={`${wIndex}-${dIndex}`}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      delay: (wIndex * 7 + dIndex) * 0.002,
                      type: "spring",
                      stiffness: 400,
                      damping: 25,
                    }}
                    title={`${day.date}: ${day.count} sessions`}
                    className={`w-3 h-3 rounded-sm cursor-pointer transition-transform hover:scale-125 ${LEVEL_COLORS[day.level]}`}
                    style={{ willChange: "transform" }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-2 mt-3">
          <span className="text-xs text-[#4A6280]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            Less
          </span>
          {LEVEL_COLORS.map((color, i) => (
            <div key={i} className={`w-3 h-3 rounded-sm ${color}`} />
          ))}
          <span className="text-xs text-[#4A6280]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            More
          </span>
        </div>
      </div>
    </article>
  );
}
