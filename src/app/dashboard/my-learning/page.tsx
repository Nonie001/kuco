import type { Metadata } from "next";
import { BookOpen } from "lucide-react";
import { MyCourseCard } from "@/components/dashboard/my-course-card";
import { DashboardSidebar } from "@/components/layout/dashboard-sidebar";
import { SiteHeader } from "@/components/layout/site-header";
import { EmptyState } from "@/components/shared/empty-state";
import { PageContainer } from "@/components/shared/page-container";
import { courses, progress } from "@/lib/mock-data";

export const metadata: Metadata = { title: "My Learning" };

export default function MyLearningPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-slate-50 py-8">
        <PageContainer className="grid gap-6 lg:grid-cols-[260px_1fr]">
          <DashboardSidebar />
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-slate-950">My Learning</h1>
            <p className="mt-2 text-slate-600">คอร์สที่ซื้อไว้, progress และบทเรียนถัดไปของคุณ.</p>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {progress.map((item) => {
                const course = courses.find((candidate) => candidate.slug === item.courseSlug);
                return course ? <MyCourseCard key={item.courseSlug} course={course} progress={item.progress} /> : null;
              })}
            </div>
            <div className="mt-8">
              <EmptyState
                icon={BookOpen}
                title="ยังไม่มีคอร์สที่ archive"
                description="คอร์สที่เรียนจบหรือพักไว้สามารถมาอยู่ตรงนี้ได้ เมื่อระบบ account เชื่อมต่อแล้ว."
              />
            </div>
          </div>
        </PageContainer>
      </main>
    </>
  );
}
