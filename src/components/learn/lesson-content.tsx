import { Download, StickyNote } from "lucide-react";
import type { Lesson } from "@/types/course";
import { Card } from "@/components/ui/card";

export function LessonContent({ lesson }: { lesson: Lesson }) {
  return (
    <div className="grid gap-5">
      <Card>
        <p className="text-sm font-semibold text-sky-700">{lesson.duration}</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">{lesson.title}</h1>
        <p className="mt-4 leading-7 text-slate-600">
          บทเรียนนี้โฟกัส outcome เดียว ดูวิดีโอ จด notes โหลด resource แล้วค่อยขยับต่อเมื่อ idea ชัดพอที่จะเอาไปใช้.
        </p>
      </Card>
      <div className="grid gap-5 md:grid-cols-2">
        <Card>
          <Download className="size-5 text-sky-600" aria-hidden="true" />
          <h2 className="mt-4 font-bold text-slate-950">Download resources</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">Worksheets, scripts และ templates จะอยู่ตรงนี้.</p>
        </Card>
        <Card>
          <StickyNote className="size-5 text-emerald-600" aria-hidden="true" />
          <h2 className="mt-4 font-bold text-slate-950">Private notes</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">พื้นที่จด note ส่วนตัวสำหรับ student account ในอนาคต.</p>
        </Card>
      </div>
    </div>
  );
}
