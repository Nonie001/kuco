import type { Metadata } from "next";
import { BadgeCheck, Lightbulb, ShieldCheck } from "lucide-react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PageContainer } from "@/components/shared/page-container";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = { title: "เกี่ยวกับเรา" };

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="border-b border-slate-200 bg-[linear-gradient(135deg,#ffffff_0%,#f8fafc_55%,#f7f3ea_100%)] py-16">
          <PageContainer>
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-wide text-sky-700">About the brand</p>
              <h1 className="mt-4 text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">
                แบรนด์คอร์สส่วนตัวสำหรับคนที่อยากขายความรู้อย่างซื่อสัตย์.
              </h1>
              <p className="mt-6 text-lg leading-8 text-slate-600">
                กูจะขายคอร์ส คือ personal learning space สำหรับคอร์ส, coaching, templates และ digital products
                ที่ช่วยให้คนเปลี่ยนประสบการณ์จริงให้เป็นคอร์ส โดยไม่ต้องเล่นบท fake guru.
              </p>
            </div>
          </PageContainer>
        </section>
        <section className="section-shell bg-white">
          <PageContainer>
            <div className="grid gap-5 md:grid-cols-3">
              {[
                { icon: ShieldCheck, title: "Positioning แบบ honest", text: "ไม่มี scarcity ปลอม ไม่มีสัญญารายได้เว่อร์ และไม่ปั่น authority เกินจริง." },
                { icon: Lightbulb, title: "ระบบที่ลงมือทำได้", text: "คอร์สเน้น offer, lesson, launch assets, templates และ workflow ที่ใช้ซ้ำได้." },
                { icon: BadgeCheck, title: "Premium but human", text: "ดีไซน์สะอาด copy ตรง และประสบการณ์เรียนที่ friendly สำหรับ creator." },
              ].map((item) => (
                <Card key={item.title} className="p-6">
                  <item.icon className="size-6 text-sky-600" aria-hidden="true" />
                  <h2 className="mt-5 text-lg font-bold text-slate-950">{item.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
                </Card>
              ))}
            </div>
          </PageContainer>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
