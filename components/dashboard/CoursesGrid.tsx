"use client";

import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";
import { CourseCard } from "./CourseCard";
import type { Course } from "@/types";

interface CoursesGridProps {
  courses: Course[];
  errorMessage?: string | null;
}

export function CoursesGrid({ courses, errorMessage }: CoursesGridProps) {
  return (
    <>
      {errorMessage && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="col-span-full flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#F59E0B]/20 bg-[#F59E0B]/8 text-[#F59E0B] text-xs"
          style={{ fontFamily: "'DM Sans', sans-serif" }}
        >
          <AlertTriangle size={14} />
          {errorMessage}
        </motion.div>
      )}
      {courses.map((course, i) => (
        <CourseCard key={course.id} course={course} index={i} />
      ))}
    </>
  );
}
