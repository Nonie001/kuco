import type { Metadata } from "next";
import { BookOpen, ChartNoAxesCombined, CreditCard, PlusCircle, Users } from "lucide-react";
import { AdminStatCard } from "@/components/admin/admin-stat-card";
import { CourseTable } from "@/components/admin/course-table";
import { RecentEnrollments } from "@/components/admin/recent-enrollments";
import { AdminSidebar } from "@/components/layout/admin-sidebar";
import { SiteHeader } from "@/components/layout/site-header";
import { EmptyState } from "@/components/shared/empty-state";
import { PageContainer } from "@/components/shared/page-container";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = { title: "Owner Admin" };

export default function AdminPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-slate-50 py-8">
        <PageContainer className="grid gap-6 lg:grid-cols-[260px_1fr]">
          <AdminSidebar />
          <div className="grid gap-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-950">Owner dashboard</h1>
                <p className="mt-2 text-slate-600">จัดการคอร์สของเรา, students, orders, revenue และ course performance.</p>
              </div>
              <Button href="/admin/courses">
                <PlusCircle className="size-4" aria-hidden="true" />
                สร้างคอร์สใหม่
              </Button>
            </div>
            <div className="grid gap-5 sm:grid-cols-4">
              <AdminStatCard label="Students" value="8,512" icon={Users} />
              <AdminStatCard label="My Courses" value="3" icon={BookOpen} />
              <AdminStatCard label="Orders" value="1,240" icon={CreditCard} />
              <AdminStatCard label="Revenue" value="฿426k" icon={ChartNoAxesCombined} />
            </div>
            <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
              <Card>
                <h2 className="text-xl font-bold tracking-tight text-slate-950">Revenue overview</h2>
                <div className="mt-6 flex h-56 items-end gap-3">
                  {[42, 58, 48, 72, 65, 88, 78].map((height, index) => (
                    <div key={index} className="flex-1 rounded-t-md bg-sky-500" style={{ height: `${height}%` }} />
                  ))}
                </div>
              </Card>
              <RecentEnrollments />
            </div>
            <CourseTable />
            <EmptyState
              icon={PlusCircle}
              title="เตรียม product ถัดไป"
              description="Drafts, modules, pricing, orders และ publishing states สามารถต่อกับ Supabase ได้ในรอบถัดไป."
              action={{ label: "Manage My Courses", href: "/admin/courses" }}
            />
          </div>
        </PageContainer>
      </main>
    </>
  );
}
