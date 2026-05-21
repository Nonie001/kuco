import { BadgeCheck, Clock, ShieldCheck, Trophy } from "lucide-react";
import type { Course } from "@/types/course";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function PurchaseCard({ course }: { course: Course }) {
  return (
    <Card className="sticky top-24 p-6 shadow-xl shadow-slate-200/70">
      <p className="text-sm font-medium text-slate-500">Full course access</p>
      <p className="mt-2 text-3xl font-bold">{formatPrice(course.price)}</p>
      <Button href={`/learn/${course.slug}/${course.modules[0].lessons[0].slug}`} className="mt-5 w-full">
        เริ่มเรียนคอร์สนี้
      </Button>
      <div className="mt-5 grid gap-3 text-sm text-slate-600">
        <span className="flex items-center gap-2">
          <ShieldCheck className="size-4 text-emerald-600" aria-hidden="true" />
          เรียนได้ตลอด
        </span>
        <span className="flex items-center gap-2">
          <Trophy className="size-4 text-sky-600" aria-hidden="true" />
          Templates และ resources
        </span>
        <span className="flex items-center gap-2">
          <Clock className="size-4 text-orange-500" aria-hidden="true" />
          เรียนตามจังหวะตัวเอง
        </span>
        <span className="flex items-center gap-2">
          <BadgeCheck className="size-4 text-emerald-600" aria-hidden="true" />
          Guarantee note placeholder
        </span>
      </div>
    </Card>
  );
}
