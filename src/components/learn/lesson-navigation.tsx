import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Course, Lesson } from "@/types/course";
import { Button } from "@/components/ui/button";

export function LessonNavigation({ course, lesson }: { course: Course; lesson: Lesson }) {
  const lessons = course.modules.flatMap((module) => module.lessons);
  const index = lessons.findIndex((item) => item.slug === lesson.slug);
  const previous = lessons[index - 1];
  const next = lessons[index + 1];

  return (
    <div className="flex flex-col gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:justify-between">
      {previous ? (
        <Button href={`/learn/${course.slug}/${previous.slug}`} variant="secondary">
          <ArrowLeft className="size-4" aria-hidden="true" />
          บทก่อนหน้า
        </Button>
      ) : (
        <span />
      )}
      {next ? (
        <Button href={`/learn/${course.slug}/${next.slug}`}>
          บทถัดไป
          <ArrowRight className="size-4" aria-hidden="true" />
        </Button>
      ) : (
        <Link href="/dashboard/my-learning" className="text-sm font-semibold text-sky-700">
          กลับไป My Learning
        </Link>
      )}
    </div>
  );
}
