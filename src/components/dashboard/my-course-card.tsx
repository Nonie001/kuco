import type { Course } from "@/types/course";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function MyCourseCard({ course, progress }: { course: Course; progress: number }) {
  return (
    <Card>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-sky-700">{course.category}</p>
          <h3 className="mt-2 font-bold text-slate-950">{course.title}</h3>
        </div>
        <span className="text-sm font-bold text-slate-700">{progress}%</span>
      </div>
      <div className="mt-5 h-2 rounded-full bg-slate-100">
        <div className="h-full rounded-full bg-sky-600" style={{ width: `${progress}%` }} />
      </div>
      <Button href={`/learn/${course.slug}/${course.modules[0].lessons[0].slug}`} variant="secondary" className="mt-5 w-full">
        เรียนต่อ
      </Button>
    </Card>
  );
}
