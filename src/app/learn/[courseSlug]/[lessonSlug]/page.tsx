import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LessonContent } from "@/components/learn/lesson-content";
import { LessonNavigation } from "@/components/learn/lesson-navigation";
import { LessonSidebar } from "@/components/learn/lesson-sidebar";
import { VideoPlayer } from "@/components/learn/video-player";
import { PageContainer } from "@/components/shared/page-container";
import { courses } from "@/lib/mock-data";

type Props = { params: Promise<{ courseSlug: string; lessonSlug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { courseSlug, lessonSlug } = await params;
  const course = courses.find((item) => item.slug === courseSlug);
  const lesson = course?.modules.flatMap((module) => module.lessons).find((item) => item.slug === lessonSlug);
  return { title: lesson ? `${lesson.title} - ${course?.title}` : "Lesson" };
}

export function generateStaticParams() {
  return courses.flatMap((course) =>
    course.modules.flatMap((module) =>
      module.lessons.map((lesson) => ({
        courseSlug: course.slug,
        lessonSlug: lesson.slug,
      })),
    ),
  );
}

export default async function LessonPage({ params }: Props) {
  const { courseSlug, lessonSlug } = await params;
  const course = courses.find((item) => item.slug === courseSlug);
  const lesson = course?.modules.flatMap((module) => module.lessons).find((item) => item.slug === lessonSlug);

  if (!course || !lesson) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-slate-50 py-5">
      <PageContainer className="grid gap-5 lg:grid-cols-[320px_1fr]">
        <LessonSidebar course={course} activeLessonSlug={lesson.slug} />
        <div className="grid gap-5">
          <VideoPlayer />
          <LessonContent lesson={lesson} />
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="mb-4 flex items-center justify-between text-sm font-semibold text-slate-700">
              <span>Course progress</span>
              <span>42%</span>
            </div>
            <div className="h-2 rounded-full bg-slate-100">
              <div className="h-full w-[42%] rounded-full bg-sky-600" />
            </div>
          </div>
          <LessonNavigation course={course} lesson={lesson} />
        </div>
      </PageContainer>
    </main>
  );
}
