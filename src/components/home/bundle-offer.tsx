import { CreditCard, Layers, PlayCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { PageContainer } from "@/components/shared/page-container";

export function BundleOffer() {
  return (
    <section className="section-shell bg-white">
      <PageContainer>
        <Card className="grid gap-8 overflow-hidden border-sky-100 bg-[linear-gradient(135deg,#ffffff_0%,#eff6ff_52%,#f7f3ea_100%)] p-8 shadow-xl shadow-slate-200/70 lg:grid-cols-[1fr_360px] lg:p-10">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-sky-700">Course bundle</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              เอาระบบทำคอร์สทั้งชุดไปใช้ใน path เดียว.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-slate-600">
              เริ่มจากคอร์สแรก แล้วค่อยสร้าง offer, lesson, launch assets และ sales page แบบ step by step.
              ไม่มี fluff มีแต่บทเรียน, template และ workflow ที่เอาไปลงมือทำได้จริง.
            </p>
            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {[
                { icon: PlayCircle, label: "3 คอร์สโฟกัส" },
                { icon: Layers, label: "24 templates" },
                { icon: CreditCard, label: "Launch checklist" },
              ].map((item) => (
                <span key={item.label} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm">
                  <item.icon className="size-4 text-sky-600" aria-hidden="true" />
                  {item.label}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Bundle price</p>
            <p className="mt-2 text-4xl font-bold tracking-tight text-slate-950">฿5,900</p>
            <p className="mt-3 text-sm leading-6 text-slate-600">เรียนได้ตลอด, มี template, update และ student dashboard.</p>
            <Button href="/pricing" className="mt-6 w-full">
              ดู Bundle Offer
            </Button>
          </div>
        </Card>
      </PageContainer>
    </section>
  );
}
