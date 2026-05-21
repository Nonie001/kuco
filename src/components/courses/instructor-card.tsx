import type { Instructor } from "@/types/course";
import { Card } from "@/components/ui/card";

export function InstructorCard({ instructor }: { instructor: Instructor }) {
  return (
    <Card className="flex gap-4">
      <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-sky-600 font-bold text-white shadow-sm shadow-sky-600/20">
        {instructor.initials}
      </div>
      <div>
        <h3 className="font-bold">{instructor.name}</h3>
        <p className="text-sm font-medium text-zinc-500">{instructor.role}</p>
        <p className="mt-3 text-sm leading-6 text-slate-600">{instructor.bio}</p>
      </div>
    </Card>
  );
}
