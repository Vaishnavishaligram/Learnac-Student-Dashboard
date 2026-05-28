"use client";

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { useRef, useState } from "react";
import * as LucideIcons from "lucide-react";
import { Clock, ChevronRight } from "lucide-react";
import type { Course } from "@/types";
import { COURSE_COLORS } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface CourseCardProps {
  course: Course;
  index: number;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyIcon = React.ComponentType<any>;

function DynamicIcon({ name, size = 20, className, style }: { name: string; size?: number; className?: string; style?: React.CSSProperties }) {
  const icons = LucideIcons as unknown as Record<string, AnyIcon>;
  const Icon: AnyIcon = icons[name] ?? icons["BookOpen"];
  return <Icon size={size} className={className} style={style} />;
}

export function CourseCard({ course, index }: CourseCardProps) {
  const colorSet = COURSE_COLORS[index % COURSE_COLORS.length];
  const [hovered, setHovered] = useState(false);
  const cardRef = useRef<HTMLElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [4, -4]), { stiffness: 300, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-4, 4]), { stiffness: 300, damping: 20 });

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
    setHovered(false);
  }

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 + index * 0.1, type: "spring", stiffness: 300, damping: 24 }}
      whileHover={{ scale: 1.02, transition: { type: "spring", stiffness: 300, damping: 20 } }}
      style={{
        rotateX, rotateY, transformStyle: "preserve-3d", willChange: "transform",
        borderColor: hovered ? `${colorSet.from}40` : "#1E2A3A",
        background: "#0D1117",
        boxShadow: hovered
          ? `0 8px 40px rgba(0,0,0,0.6), 0 0 30px ${colorSet.glow}`
          : "0 4px 24px rgba(0,0,0,0.4)",
        transition: "border-color 0.3s, box-shadow 0.3s",
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden rounded-2xl border cursor-pointer noise-overlay group"
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: `radial-gradient(ellipse at top left, ${colorSet.from}12 0%, transparent 60%)` }}
      />
      <div
        className="absolute top-0 left-4 right-4 h-[1px]"
        style={{
          background: `linear-gradient(90deg, transparent, ${colorSet.from}60, transparent)`,
          opacity: hovered ? 1 : 0, transition: "opacity 0.3s",
        }}
      />
      <div className="relative z-10 p-5">
        <div className="flex items-start justify-between mb-4">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: `linear-gradient(135deg, ${colorSet.from}20, ${colorSet.to}10)`, border: `1px solid ${colorSet.from}30` }}
          >
            <DynamicIcon name={course.icon_name} size={18} style={{ color: colorSet.from }} />
          </div>
          <div
            className="flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-medium"
            style={{ background: `${colorSet.from}12`, border: `1px solid ${colorSet.from}25`, color: colorSet.from, fontFamily: "'DM Mono', monospace" }}
          >
            <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: colorSet.from }} />
            Active
          </div>
        </div>
        <h3 className="text-sm font-semibold text-[#E8EFF8] mb-1 leading-tight" style={{ fontFamily: "'Syne', sans-serif" }}>
          {course.title}
        </h3>
        <div className="flex items-center gap-1.5 mb-4">
          <Clock size={11} className="text-[#4A6280]" />
          <span className="text-xs text-[#4A6280]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
            ~{Math.ceil((100 - course.progress) * 0.4)}h remaining
          </span>
        </div>
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs text-[#4A6280]" style={{ fontFamily: "'DM Mono', monospace" }}>Progress</span>
            <span className="text-xs font-bold" style={{ color: colorSet.from, fontFamily: "'DM Mono', monospace" }}>{course.progress}%</span>
          </div>
          <div className="h-1.5 rounded-full bg-[#1A2332] overflow-hidden">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: `${course.progress}%` }}
              transition={{ delay: 0.6 + index * 0.1, duration: 1.2, ease: [0.34, 1.56, 0.64, 1] }}
              className="h-full rounded-full"
              style={{ background: `linear-gradient(90deg, ${colorSet.from}, ${colorSet.to})`, boxShadow: `0 0 8px ${colorSet.glow}`, willChange: "width" }}
            />
          </div>
        </div>
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.2 }}
          className={cn("mt-4 w-full flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium transition-colors")}
          style={{ background: `${colorSet.from}15`, border: `1px solid ${colorSet.from}30`, color: colorSet.from, fontFamily: "'DM Sans', sans-serif" }}
        >
          Continue Learning <ChevronRight size={14} />
        </motion.button>
      </div>
    </motion.article>
  );
}
