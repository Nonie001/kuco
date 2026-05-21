import { Button } from "@/components/ui/button";
import { PageContainer } from "@/components/shared/page-container";

export function FinalCta() {
  return (
    <section className="py-16">
      <PageContainer>
        <div className="rounded-3xl border border-slate-200 bg-white px-6 py-12 text-center shadow-xl shadow-slate-200/70">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            เริ่มจากคอร์สเดียว แล้วสร้างธุรกิจความรู้แบบ step by step.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-slate-600">
            เรียนระบบเบื้องหลังคอร์สที่ขายได้จริง แล้วใช้ template และ workflow ไปสร้างของคุณเอง.
          </p>
          <div className="mt-8 flex justify-center">
            <Button href="/courses">ดูคอร์สทั้งหมด</Button>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
