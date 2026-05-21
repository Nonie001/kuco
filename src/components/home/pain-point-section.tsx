import { AlertCircle, Layers, MessageSquare, TimerReset } from "lucide-react";
import { Card } from "@/components/ui/card";
import { PageContainer } from "@/components/shared/page-container";
import { SectionHeader } from "@/components/shared/section-header";

const painPoints = [
  {
    title: "ความรู้เยอะ แต่ยังไม่เป็นระบบ",
    description: "คุณเก่งหลายอย่าง แต่การเปลี่ยนให้เป็น course promise และ lesson flow ที่คนเข้าใจง่าย ไม่ได้ง่ายอย่างที่คิด.",
    icon: Layers,
  },
  {
    title: "Offer ยังฟังดูธรรมดา",
    description: "ไอเดียคอร์สส่วนใหญ่ขายยาก เพราะ buyer ยังไม่เห็น result, value และ next step แบบชัด ๆ.",
    icon: MessageSquare,
  },
  {
    title: "ทำใหญ่เกิน ก่อนจะขายจริง",
    description: "คอร์สไม่ต้องเริ่มจาก platform ใหญ่โต แต่ต้องมี offer ที่ชัด, lesson ที่ช่วยคนได้ และ sales path ที่ไม่รก.",
    icon: TimerReset,
  },
  {
    title: "ไม่อยากขายแบบ fake guru",
    description: "คุณอยากขายความรู้อย่างมั่นใจ โดยไม่ต้อง hype เกินจริง, กดดันคนซื้อ หรือทำเหมือนผลลัพธ์เกิดในคืนเดียว.",
    icon: AlertCircle,
  },
];

export function PainPointSection() {
  return (
    <section className="section-shell bg-white">
      <PageContainer>
        <SectionHeader
          eyebrow="ปัญหาจริงก่อนขาย"
          title="การขายคอร์สไม่ใช่แค่กดอัดวิดีโอ."
          description="ก่อนคนจะซื้อ เขาต้องเชื่อในวิธีคิดของคุณ เห็น outcome ชัด และรู้ว่าคอร์สนี้พาเขาเดินต่อได้จริง."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {painPoints.map((item) => (
            <Card key={item.title} className="p-6">
              <div className="flex size-11 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                <item.icon className="size-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-lg font-semibold tracking-tight text-slate-950">{item.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
            </Card>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
