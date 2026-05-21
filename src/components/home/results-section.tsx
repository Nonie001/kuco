import { CheckCircle2 } from "lucide-react";
import { PageContainer } from "@/components/shared/page-container";
import { SectionHeader } from "@/components/shared/section-header";

const results = [
  "เปลี่ยนความรู้กว้าง ๆ ให้เป็น course promise ที่คนเข้าใจทันที.",
  "วาง curriculum ที่ไม่ล้น และช่วยให้ learner เรียนจบได้จริง.",
  "เขียน sales page ที่อธิบาย offer ชัด โดยไม่ต้องขายแบบยัดเยียด.",
  "Launch ด้วย content, proof, template และ buyer journey ที่เรียบง่าย.",
  "ปรับ offer จาก testimonial, objection และ student progress.",
  "สร้าง digital product business แบบ practical ทีละขั้น.",
];

export function ResultsSection() {
  return (
    <section className="section-shell bg-[linear-gradient(180deg,#f7f3ea_0%,#ffffff_100%)]">
      <PageContainer>
        <SectionHeader
          eyebrow="ผลลัพธ์ที่ได้"
          title="เรียนแล้วควรทำอะไรได้บ้าง"
          description="เป้าหมายไม่ใช่ทำให้ดูยุ่งหรือดูโปร แต่คือสร้าง course offer ที่ make sense ช่วยคนได้ และมีโอกาสขายจริง."
        />
        <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2">
          {results.map((result) => (
            <div key={result} className="flex gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-600" aria-hidden="true" />
              <p className="text-sm leading-6 text-slate-700">{result}</p>
            </div>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
