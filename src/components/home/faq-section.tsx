import { PageContainer } from "@/components/shared/page-container";
import { SectionHeader } from "@/components/shared/section-header";

const faqs = [
  ["เว็บนี้เป็น marketplace ไหม?", "ไม่ใช่ นี่คือเว็บขายคอร์สส่วนตัวของแบรนด์เดียว มีคอร์ส, bundle, coaching และ digital product ของเราเองเท่านั้น."],
  ["คอร์สเหมาะกับใคร?", "เหมาะกับ creator, freelancer, consultant, solo founder และสาย technical ที่อยากเปลี่ยนประสบการณ์ให้เป็น learning product ที่ขายได้."],
  ["ต้องมี audience ใหญ่ก่อนหรือเปล่า?", "ไม่จำเป็น จุดแรกคือ offer ต้องชัดก่อน คอร์สจะช่วยวาง foundation ก่อนที่คุณจะ overbuild เรื่อง launch."],
  ["ตอนนี้มี backend แล้วไหม?", "ยัง เวอร์ชันนี้ใช้ mock data ก่อน แต่ structure พร้อมต่อ auth, payment, order และ student progress ในอนาคต."],
];

export function FaqSection() {
  return (
    <section className="py-16">
      <PageContainer>
        <SectionHeader title="คำถามก่อนเริ่มเรียน" />
        <div className="mx-auto mt-10 max-w-3xl divide-y divide-zinc-200 rounded-lg border border-zinc-200">
          {faqs.map(([question, answer]) => (
            <div key={question} className="p-5">
              <h3 className="font-semibold">{question}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-600">{answer}</p>
            </div>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
