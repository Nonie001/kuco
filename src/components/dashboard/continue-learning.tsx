import { courses, progress } from "@/lib/mock-data";
import { MyCourseCard } from "@/components/dashboard/my-course-card";

export function ContinueLearning() {
  return (
    <section>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-bold tracking-tight text-slate-950">เรียนต่อ</h2>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        {progress.map((item) => {
          const course = courses.find((candidate) => candidate.slug === item.courseSlug);
          return course ? <MyCourseCard key={item.courseSlug} course={course} progress={item.progress} /> : null;
        })}
      </div>
    </section>
  );
}
