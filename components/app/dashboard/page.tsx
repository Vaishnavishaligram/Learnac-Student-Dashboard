import { Suspense } from "react";
import { getCourses } from "@/lib/supabase";
import { MOCK_COURSES } from "@/lib/utils";
import { BentoGrid } from "@/components/dashboard/BentoGrid";
import { CoursesGrid } from "@/components/dashboard/CoursesGrid";
import { CoursesSkeleton } from "@/components/dashboard/CoursesSkeleton";
import type { Course } from "@/types";

async function CoursesSection() {
  let courses: Course[] = [];
  let error: string | null = null;

  try {
    const data = await getCourses();
    courses = data ?? MOCK_COURSES;
  } catch (err) {
    console.error("Failed to fetch courses:", err);
    // Graceful fallback to mock data
    courses = MOCK_COURSES;
    error = "Using offline data — Supabase connection unavailable.";
  }

  return <CoursesGrid courses={courses} errorMessage={error} />;
}

export default function DashboardPage() {
  return (
    <BentoGrid>
      <Suspense fallback={<CoursesSkeleton />}>
        <CoursesSection />
      </Suspense>
    </BentoGrid>
  );
}
