import { BadgeCheck, Lightbulb, Trophy } from "lucide-react";
import { Card } from "@/components/ui/card";
import { PageContainer } from "@/components/shared/page-container";
import { Badge } from "@/components/ui/card";

export function WhyLearnFromMe() {
  return (
    <section className="section-shell bg-white">
      <PageContainer className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <Badge className="mb-5 border-emerald-200 bg-emerald-50 text-emerald-700">ทำไมต้องเรียนที่นี่</Badge>
          <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            สอนระบบทำคอร์สที่ใช้จริง เพื่อเปลี่ยนความรู้ให้เป็น product.
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-600">
            เว็บนี้ไม่ใช่ marketplace และไม่ได้ให้ใครมาอัปโหลดคอร์สขายเอง แต่นี่คือ personal learning space
            สำหรับคนที่อยากได้ระบบ practical, positioning ที่ซื่อสัตย์ และวิธีสร้าง digital product จากประสบการณ์จริง.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          {[
            { icon: Lightbulb, title: "Practical", text: "Framework, example และ template ที่เอาไปใช้ต่อได้ทันที." },
            { icon: BadgeCheck, title: "Honest", text: "ไม่มีสัญญารายได้เว่อร์ ไม่มี pressure trick มีแต่งานจริง." },
            { icon: Trophy, title: "Outcome-led", text: "ทุกบทเรียนพาไปสู่ offer, product หรือ launch ที่ชัดขึ้น." },
          ].map((item) => (
            <Card key={item.title} className="p-6">
              <item.icon className="size-6 text-sky-600" aria-hidden="true" />
              <h3 className="mt-5 font-semibold text-slate-950">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
            </Card>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
