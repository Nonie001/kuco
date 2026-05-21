import Image from "next/image";
import { Clock, Star, Users } from "lucide-react";
import type { Course } from "@/types/course";
import { PageContainer } from "@/components/shared/page-container";
import { Badge } from "@/components/ui/card";

export function CourseHero({ course }: { course: Course }) {
  const Icon = course.icon;

  return (
    <section className="border-b border-slate-200 bg-[linear-gradient(135deg,#ffffff_0%,#f8fafc_55%,#f7f3ea_100%)] py-14">
      <PageContainer className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <Badge>{course.category}</Badge>
          <div className={`mt-6 flex size-14 items-center justify-center rounded-2xl ${course.accent} text-white shadow-sm`}>
            <Icon className="size-7" aria-hidden="true" />
          </div>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-950 sm:text-6xl">{course.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">{course.description}</p>
        </div>
        <div className="grid gap-4">
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/70">
            <Image
              src={course.coverImage}
              alt={`${course.title} course mockup`}
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 420px, 100vw"
              priority
            />
          </div>
          <div className="grid grid-cols-3 gap-3 text-sm">
            <span className="rounded-2xl border border-slate-200 bg-white p-3">
              <Star className="mb-2 size-4 fill-amber-400 text-amber-400" aria-hidden="true" />
              {course.rating} rating
            </span>
            <span className="rounded-2xl border border-slate-200 bg-white p-3">
              <Users className="mb-2 size-4 text-sky-600" aria-hidden="true" />
              {course.students.toLocaleString()} learners
            </span>
            <span className="rounded-2xl border border-slate-200 bg-white p-3">
              <Clock className="mb-2 size-4 text-emerald-600" aria-hidden="true" />
              {course.duration}
            </span>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
