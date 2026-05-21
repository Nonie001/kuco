import type { Metadata } from "next";
import { PlusCircle } from "lucide-react";
import { CourseTable } from "@/components/admin/course-table";
import { AdminSidebar } from "@/components/layout/admin-sidebar";
import { SiteHeader } from "@/components/layout/site-header";
import { EmptyState } from "@/components/shared/empty-state";
import { PageContainer } from "@/components/shared/page-container";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Manage My Courses" };

export default function AdminCoursesPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-slate-50 py-8">
        <PageContainer className="grid gap-6 lg:grid-cols-[260px_1fr]">
          <AdminSidebar />
          <div className="grid gap-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-950">Manage My Courses</h1>
                <p className="mt-2 text-slate-600">จัดการ catalog, pricing, publishing state, students และ course performance.</p>
              </div>
              <Button>
                <PlusCircle className="size-4" aria-hidden="true" />
                สร้างคอร์สใหม่
              </Button>
            </div>
            <CourseTable />
            <EmptyState
              icon={PlusCircle}
              title="Course editor placeholder"
              description="รอบถัดไปสามารถทำ editor สำหรับ modules, lessons, pricing, bonuses และ purchase details ได้."
            />
          </div>
        </PageContainer>
      </main>
    </>
  );
}
