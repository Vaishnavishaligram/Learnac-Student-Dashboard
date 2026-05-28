import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateActivityData() {
  const data = [];
  const today = new Date();
  for (let i = 364; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const rand = Math.random();
    let level: 0 | 1 | 2 | 3 | 4 = 0;
    let count = 0;
    if (rand > 0.6) { level = 1; count = Math.floor(Math.random() * 3) + 1; }
    if (rand > 0.75) { level = 2; count = Math.floor(Math.random() * 3) + 3; }
    if (rand > 0.87) { level = 3; count = Math.floor(Math.random() * 3) + 6; }
    if (rand > 0.94) { level = 4; count = Math.floor(Math.random() * 3) + 9; }
    data.push({ date: date.toISOString().split("T")[0], count, level });
  }
  return data;
}

export function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

export const COURSE_COLORS = [
  { from: "#00D4FF", to: "#0EA5E9", glow: "rgba(0,212,255,0.15)" },
  { from: "#7C3AED", to: "#A855F7", glow: "rgba(124,58,237,0.15)" },
  { from: "#10B981", to: "#059669", glow: "rgba(16,185,129,0.15)" },
  { from: "#F59E0B", to: "#D97706", glow: "rgba(245,158,11,0.15)" },
  { from: "#F43F5E", to: "#E11D48", glow: "rgba(244,63,94,0.15)" },
];

export const MOCK_COURSES = [
  { id: "1", title: "Advanced React Patterns", progress: 75, icon_name: "Code2", created_at: new Date().toISOString() },
  { id: "2", title: "System Design & Architecture", progress: 42, icon_name: "Layers", created_at: new Date().toISOString() },
  { id: "3", title: "TypeScript Deep Dive", progress: 90, icon_name: "FileCode", created_at: new Date().toISOString() },
  { id: "4", title: "Database Engineering", progress: 28, icon_name: "Database", created_at: new Date().toISOString() },
];

export const COURSE_GRADIENTS = [
  "from-[#00D4FF] to-[#0EA5E9]",
  "from-[#7C3AED] to-[#A855F7]",
  "from-[#10B981] to-[#059669]",
  "from-[#F59E0B] to-[#D97706]",
];

export const COURSE_ACCENT_COLORS = ["#00D4FF", "#7C3AED", "#10B981", "#F59E0B"];
