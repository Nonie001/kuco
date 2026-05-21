import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function WelcomeCard() {
  return (
    <Card className="border-sky-100 bg-[linear-gradient(135deg,#ffffff_0%,#eff6ff_65%,#f7f3ea_100%)] p-7">
      <p className="text-sm font-semibold text-sky-700">Welcome back, Anas</p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">กลับมาเรียนต่อจากจุดเดิม.</h1>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
        คอร์สที่ซื้อไว้, progress, templates และบทเรียนถัดไปอยู่ใน student area เดียวที่ใช้ง่าย.
      </p>
      <Button href="/dashboard/my-learning" className="mt-6">
        เรียนต่อ
      </Button>
    </Card>
  );
}
