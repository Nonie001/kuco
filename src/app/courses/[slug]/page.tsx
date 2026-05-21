import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BadgeCheck, CheckCircle2, Gift } from "lucide-react";
import { CurriculumSection } from "@/components/courses/curriculum-section";
import { CourseHero } from "@/components/courses/course-hero";
import { InstructorCard } from "@/components/courses/instructor-card";
import { PurchaseCard } from "@/components/courses/purchase-card";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Badge, Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PageContainer } from "@/components/shared/page-container";
import { courses } from "@/lib/mock-data";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const course = courses.find((item) => item.slug === slug);
  return { title: course?.title ?? "คอร์ส", description: course?.description };
}

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export default async function CourseDetailPage({ params }: Props) {
  const { slug } = await params;
  const course = courses.find((item) => item.slug === slug);

  if (!course) {
    notFound();
  }

  return (
    <>
      <SiteHeader />
      <main>
        <CourseHero course={course} />
        <PageContainer className="grid gap-10 py-12 lg:grid-cols-[1fr_360px]">
          <div className="grid gap-10">
            <section>
              <Card className="border-sky-100 bg-sky-50/70 p-6">
                <div className="flex gap-4">
                  <BadgeCheck className="mt-1 size-6 shrink-0 text-sky-600" aria-hidden="true" />
                  <div>
                    <h2 className="text-2xl font-bold tracking-tight text-slate-950">ผลลัพธ์หลักของคอร์ส</h2>
                    <p className="mt-3 leading-7 text-slate-600">
                      เรียนจบแล้วคุณควรมี offer ที่ชัดขึ้น, โครงบทเรียนที่ใช้งานได้ และ asset ที่เอาไปใช้กับคอร์สหรือ digital product ของตัวเองต่อได้.
                    </p>
                  </div>
                </div>
              </Card>
            </section>
            <section>
              <h2 className="text-2xl font-bold tracking-tight text-slate-950">สิ่งที่จะได้เรียน</h2>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {course.outcomes.map((outcome) => (
                  <Card key={outcome} className="flex gap-3 text-sm font-medium">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-hidden="true" />
                    {outcome}
                  </Card>
                ))}
              </div>
            </section>
            <section>
              <h2 className="text-2xl font-bold tracking-tight text-slate-950">เหมาะกับใคร</h2>
              <div className="mt-5 flex flex-wrap gap-2">
                {course.audience.map((item) => (
                  <Badge key={item}>{item}</Badge>
                ))}
              </div>
            </section>
            <CurriculumSection course={course} />
            <section>
              <h2 className="text-2xl font-bold tracking-tight text-slate-950">Bonus และ resources</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                {["Course promise worksheet", "Launch content checklist", "Sales page outline"].map((item) => (
                  <Card key={item}>
                    <Gift className="size-5 text-orange-500" aria-hidden="true" />
                    <p className="mt-4 text-sm font-semibold text-slate-800">{item}</p>
                  </Card>
                ))}
              </div>
            </section>
            <section>
              <h2 className="mb-5 text-2xl font-bold tracking-tight text-slate-950">เกี่ยวกับผู้สอน</h2>
              <InstructorCard instructor={course.instructor} />
            </section>
            <section>
              <h2 className="text-2xl font-bold tracking-tight text-slate-950">Student results</h2>
              <Card className="mt-5">
                <p className="text-lg font-bold">{course.rating}/5 จาก {course.reviews} รีวิวของนักเรียน</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  คนเรียนชอบ structure ที่ชัด, template ที่เอาไปใช้ได้ และวิธีสอนตรง ๆ แบบไม่ hype.
                </p>
              </Card>
            </section>
            <section>
              <h2 className="text-2xl font-bold tracking-tight text-slate-950">FAQ</h2>
              <div className="mt-5 grid gap-3">
                {["เรียนได้นานแค่ไหน?", "มือใหม่เรียนได้ไหม?", "มี resource ให้ดาวน์โหลดไหม?"].map((question) => (
                  <Card key={question}>
                    <h3 className="font-semibold">{question}</h3>
                    <p className="mt-2 text-sm text-slate-600">ได้ คอร์สออกแบบให้กลับมาเปิดดูซ้ำ และใช้เป็น reference ตอนลงมือทำจริง.</p>
                  </Card>
                ))}
              </div>
            </section>
          </div>
          <aside className="hidden lg:block">
            <PurchaseCard course={course} />
          </aside>
        </PageContainer>
        <div className="sticky bottom-0 border-t border-slate-200 bg-white p-4 lg:hidden">
          <Button href={`/learn/${course.slug}/${course.modules[0].lessons[0].slug}`} className="w-full">
            เริ่มเรียนคอร์สนี้
          </Button>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
