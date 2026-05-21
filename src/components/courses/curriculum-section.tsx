import { PlayCircle } from "lucide-react";
import type { Course } from "@/types/course";
import { Card } from "@/components/ui/card";

export function CurriculumSection({ course }: { course: Course }) {
  return (
    <section>
      <h2 className="text-2xl font-bold tracking-tight text-slate-950">Curriculum</h2>
      <div className="mt-5 grid gap-4">
        {course.modules.map((module) => (
          <Card key={module.title} className="p-0">
            <div className="border-b border-slate-100 p-5">
              <h3 className="font-semibold">{module.title}</h3>
            </div>
            <ul className="divide-y divide-slate-100">
              {module.lessons.map((lesson) => (
                <li key={lesson.slug} className="flex items-center justify-between gap-4 p-5">
                  <span className="flex items-center gap-3 text-sm font-medium">
                    <PlayCircle className="size-4 text-sky-600" aria-hidden="true" />
                    {lesson.title}
                  </span>
                  <span className="text-sm text-zinc-500">{lesson.duration}</span>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </div>
    </section>
  );
}
