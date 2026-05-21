import { learningPath } from "@/lib/mock-data";
import { Card } from "@/components/ui/card";
import { PageContainer } from "@/components/shared/page-container";
import { SectionHeader } from "@/components/shared/section-header";

export function LearningPathSection() {
  return (
    <section id="learning-path" className="section-shell bg-slate-50">
      <PageContainer>
        <SectionHeader
          eyebrow="Learning path"
          title="Beginner -> Build -> Launch -> Sell"
          description="คอร์สถูกวางเป็นเส้นทางเรียนจริง ไม่ใช่บทเรียนสุ่ม ๆ เริ่มจากจุดที่คุณอยู่ แล้วค่อยขยับไปสู่ offer ที่ขายได้."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {learningPath.map((item) => (
            <Card key={item.title} className="relative overflow-hidden p-6">
              <span className="text-sm font-bold text-sky-600">{item.step}</span>
              <div className="mt-5 flex size-12 items-center justify-center rounded-xl bg-cream text-orange-600">
                <item.icon className="size-6" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-xl font-semibold tracking-tight text-slate-950">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
            </Card>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
