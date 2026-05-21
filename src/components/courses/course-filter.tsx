import { SlidersHorizontal } from "lucide-react";
import { Badge, Card } from "@/components/ui/card";

const filters = ["ทั้งหมด", "Course Building", "AI Workflow", "Technical Teaching", "Coaching"];

export function CourseFilter() {
  return (
    <Card className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2 text-sm font-semibold">
        <SlidersHorizontal className="size-4" aria-hidden="true" />
        เลือกตาม focus
      </div>
      <div className="flex flex-wrap gap-2">
        {filters.map((filter, index) => (
          <Badge key={filter} className={index === 0 ? "border-sky-300 bg-sky-50 text-sky-700" : ""}>
            {filter}
          </Badge>
        ))}
      </div>
    </Card>
  );
}
