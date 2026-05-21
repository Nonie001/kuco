import Image from "next/image";
import { BadgeCheck, BookOpen, PlayCircle, Sparkles, Star, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/card";
import { PageContainer } from "@/components/shared/page-container";
import { courses } from "@/lib/mock-data";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-[linear-gradient(135deg,#ffffff_0%,#f8fafc_45%,#f7f3ea_100%)] py-20 sm:py-28">
      <PageContainer className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <Badge className="mb-6 border-sky-200 bg-sky-50 text-sky-700">
            <Sparkles className="mr-2 size-3" aria-hidden="true" />
            บทเรียนใช้งานจริง. No fake guru energy.
          </Badge>
          <h1 className="max-w-4xl text-5xl font-bold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
            สร้างคอร์สแรกให้ชัด แล้วขายอย่างมั่นใจ.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            ระบบเรียนแบบ practical สำหรับ creator, freelancer และ solo founder ที่อยากเปลี่ยนความรู้ให้เป็น digital product ที่ขายได้จริง.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/courses">ดูคอร์สทั้งหมด</Button>
            <Button href="/#learning-path" variant="secondary">
              ดู Learning Path
            </Button>
          </div>
          <div className="mt-8 grid gap-3 text-sm text-slate-600 sm:grid-cols-3">
            {[
              { icon: Users, label: "3,200+ learners" },
              { icon: Star, label: "เรตติ้งเฉลี่ย 4.9" },
              { icon: BadgeCheck, label: "มี template ให้ใช้" },
            ].map((item) => (
              <span key={item.label} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-3 py-2">
                <item.icon className="size-4 text-sky-600" aria-hidden="true" />
                {item.label}
              </span>
            ))}
          </div>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-4 text-slate-950 shadow-2xl shadow-slate-200/80">
          <div className="relative aspect-video overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
            <Image
              src={courses[0].coverImage}
              alt="Course preview mockup"
              fill
              className="object-cover"
              priority
              sizes="(min-width: 1024px) 45vw, 100vw"
            />
            <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-white/90 via-transparent to-white/30 p-5">
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span className="font-semibold text-slate-950">Course preview</span>
                <span className="rounded-full bg-white px-3 py-1 shadow-sm">เรียนไปแล้ว 68%</span>
              </div>
              <div>
                <PlayCircle className="mb-4 size-12 text-sky-600" aria-hidden="true" />
                <p className="text-2xl font-bold">เรียนระบบหลังบ้านของคอร์สที่ขายได้จริง.</p>
                <p className="mt-2 max-w-md text-sm leading-6 text-slate-600">
                  วิดีโอเรียน, templates, notes และ progress อยู่ใน student space ที่ใช้ง่าย.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <BookOpen className="size-5 text-sky-600" aria-hidden="true" />
              <p className="mt-3 text-sm font-semibold">80+ บทเรียนโฟกัส</p>
              <p className="mt-1 text-xs text-slate-500">No fluff. มีแต่ workflow.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-cream p-4">
              <BadgeCheck className="size-5 text-emerald-600" aria-hidden="true" />
              <p className="mt-3 text-sm font-semibold">Launch assets ใช้จริง</p>
              <p className="mt-1 text-xs text-slate-500">Templates, checklist, examples.</p>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
