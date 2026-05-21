import type { Metadata } from "next";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { CourseFilter } from "@/components/courses/course-filter";
import { CourseGrid } from "@/components/courses/course-grid";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PageContainer } from "@/components/shared/page-container";
import { SectionHeader } from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { courses } from "@/lib/mock-data";

export const metadata: Metadata = {
  title: "คอร์ส",
  description: "คอร์สส่วนตัวสำหรับสร้าง launch และขาย digital product แบบ practical.",
};

export default function CoursesPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="border-b border-slate-200 bg-[linear-gradient(135deg,#ffffff_0%,#f8fafc_55%,#f7f3ea_100%)] py-16">
          <PageContainer className="grid gap-8 lg:grid-cols-[1fr_360px] lg:items-end">
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-sky-700">My course catalog</p>
              <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
                คอร์ส practical สำหรับเปลี่ยนความรู้ให้เป็น digital product ที่ขายได้.
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
                ทั้งหมดคือคอร์ส, bundle และ learning program ของเราเอง ไม่ใช่ marketplace ไม่มี instructor สุ่ม ไม่มี fluff.
              </p>
            </div>
            <Card className="bg-white/80 p-6">
              <BadgeCheck className="size-6 text-emerald-600" aria-hidden="true" />
              <p className="mt-4 text-lg font-semibold text-slate-950">เริ่มตรงนี้ก่อน</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                ถ้ายังไม่ชัดว่าคอร์สจะขายอะไรและช่วยใคร ให้เริ่มจาก Course Offer System.
              </p>
              <Button href="/courses/creator-course-system" className="mt-5 w-full">
                ดูคอร์สแนะนำ
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            </Card>
          </PageContainer>
        </section>
        <section className="section-shell">
          <PageContainer>
            <SectionHeader
              eyebrow="Courses"
              title="เลือกคอร์สตาม bottleneck ที่คุณกำลังเจอ."
              description="แต่ละคอร์สเน้น result ชัด มี template ช่วย และออกแบบมาให้สร้างส่วนสำคัญของ course business ทีละชิ้น."
            />
            <div className="mt-10 grid gap-6">
              <CourseFilter />
              <CourseGrid courses={courses} />
            </div>
            <Card className="mt-12 grid gap-6 bg-cream p-8 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-slate-950">อยากได้ full system?</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Bundle รวม offer clarity, AI workflow, technical teaching, templates และ launch assets.
                </p>
              </div>
              <Button href="/pricing">ดู Bundle</Button>
            </Card>
          </PageContainer>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
