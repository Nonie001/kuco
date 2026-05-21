import Image from "next/image";
import { Clock, Layers, Star } from "lucide-react";
import type { Course } from "@/types/course";
import { formatPrice } from "@/lib/utils";
import { Badge, Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function CourseCard({ course }: { course: Course }) {
  const Icon = course.icon;
  const lessonCount = course.modules.reduce((total, module) => total + module.lessons.length, 0);

  return (
    <Card className="group flex h-full flex-col gap-5 overflow-hidden p-0 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/80">
      <div className="relative aspect-[16/10] overflow-hidden bg-zinc-100">
        <Image
          src={course.coverImage}
          alt={`${course.title} course mockup`}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
        />
      </div>
      <div className="flex items-start justify-between gap-4 px-5">
        <div className={`flex size-12 items-center justify-center rounded-xl ${course.accent} text-white`}>
          <Icon className="size-6" aria-hidden="true" />
        </div>
        <Badge>{course.category}</Badge>
      </div>
      <div className="flex-1 px-5">
        <h3 className="text-xl font-bold tracking-tight">{course.title}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-600">{course.subtitle}</p>
      </div>
      <div className="grid gap-3 px-5 text-sm text-slate-600 sm:grid-cols-3">
        <span className="inline-flex items-center gap-1">
          <Star className="size-4 fill-amber-400 text-amber-400" aria-hidden="true" />
          {course.rating}
        </span>
        <span className="inline-flex items-center gap-1">
          <Clock className="size-4 text-sky-600" aria-hidden="true" />
          {course.duration}
        </span>
        <span className="inline-flex items-center gap-1">
          <Layers className="size-4 text-emerald-600" aria-hidden="true" />
          {lessonCount} lessons
        </span>
      </div>
      <div className="flex items-center justify-between gap-4 border-t border-slate-100 px-5 pb-5 pt-4">
        <span className="font-bold">{formatPrice(course.price)}</span>
        <Button href={`/courses/${course.slug}`} variant="secondary" className="min-h-10 px-4">
          ดูรายละเอียด
        </Button>
      </div>
    </Card>
  );
}
