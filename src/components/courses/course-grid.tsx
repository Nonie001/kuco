import type { Course } from "@/types/course";
import { CourseCard } from "@/components/courses/course-card";

export function CourseGrid({ courses }: { courses: Course[] }) {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {courses.map((course) => (
        <CourseCard key={course.slug} course={course} />
      ))}
    </div>
  );
}
