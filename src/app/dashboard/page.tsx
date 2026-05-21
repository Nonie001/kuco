import type { Metadata } from "next";
import { Award } from "lucide-react";
import { ContinueLearning } from "@/components/dashboard/continue-learning";
import { ProgressCard } from "@/components/dashboard/progress-card";
import { WelcomeCard } from "@/components/dashboard/welcome-card";
import { DashboardSidebar } from "@/components/layout/dashboard-sidebar";
import { SiteHeader } from "@/components/layout/site-header";
import { CourseGrid } from "@/components/courses/course-grid";
import { EmptyState } from "@/components/shared/empty-state";
import { PageContainer } from "@/components/shared/page-container";
import { courses } from "@/lib/mock-data";

export const metadata: Metadata = { title: "Student Dashboard" };

export default function DashboardPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-slate-50 py-8">
        <PageContainer className="grid gap-6 lg:grid-cols-[260px_1fr]">
          <DashboardSidebar />
          <div className="grid gap-8">
            <WelcomeCard />
            <div className="grid gap-5 sm:grid-cols-3">
              <ProgressCard label="บทเรียนที่จบแล้ว" value="18" helper="รวมจากคอร์สที่ซื้อไว้" />
              <ProgressCard label="คอร์สที่ซื้อแล้ว" value="2" helper="รักษา momentum สัปดาห์นี้" />
              <ProgressCard label="Certificates" value="0" helper="Coming after course completion" />
            </div>
            <ContinueLearning />
            <section>
              <h2 className="mb-5 text-xl font-bold tracking-tight text-slate-950">คอร์สแนะนำถัดไป</h2>
              <CourseGrid courses={courses.slice(1)} />
            </section>
            <EmptyState
              icon={Award}
              title="Certificates coming soon"
              description="เมื่อระบบ credential พร้อม คอร์สที่เรียนจบจะสร้าง certificate ให้ในหน้านี้."
            />
          </div>
        </PageContainer>
      </main>
    </>
  );
}
