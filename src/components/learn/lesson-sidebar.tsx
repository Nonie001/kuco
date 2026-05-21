import Link from "next/link";
import { CheckCircle2, Circle } from "lucide-react";
import type { Course } from "@/types/course";
import { Card } from "@/components/ui/card";

export function LessonSidebar({ course, activeLessonSlug }: { course: Course; activeLessonSlug: string }) {
  return (
    <Card className="h-fit p-0">
      <div className="border-b border-slate-100 p-5">
        <h2 className="font-bold text-slate-950">{course.title}</h2>
        <p className="mt-1 text-sm text-slate-500">{course.modules.length} modules</p>
      </div>
      <nav className="grid">
        {course.modules.map((module) => (
          <div key={module.title} className="border-b border-slate-100 p-4 last:border-b-0">
            <p className="mb-3 text-xs font-bold uppercase tracking-wide text-slate-500">{module.title}</p>
            <div className="grid gap-1">
              {module.lessons.map((lesson) => {
                const active = lesson.slug === activeLessonSlug;
                return (
                  <Link
                    key={lesson.slug}
                    href={`/learn/${course.slug}/${lesson.slug}`}
                    className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
                      active ? "bg-sky-50 font-semibold text-sky-800" : "text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {active ? <CheckCircle2 className="size-4" aria-hidden="true" /> : <Circle className="size-4" aria-hidden="true" />}
                    {lesson.title}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>
    </Card>
  );
}
