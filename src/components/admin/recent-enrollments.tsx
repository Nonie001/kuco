import { enrollments } from "@/lib/mock-data";
import { Card } from "@/components/ui/card";

export function RecentEnrollments() {
  return (
    <Card>
      <h2 className="text-xl font-bold tracking-tight text-slate-950">Recent orders</h2>
      <div className="mt-5 grid gap-4">
        {enrollments.map((enrollment) => (
          <div key={enrollment.id} className="flex items-center justify-between gap-4 border-b border-slate-100 pb-4 last:border-b-0 last:pb-0">
            <div>
              <p className="font-semibold text-slate-950">{enrollment.student}</p>
              <p className="text-sm text-slate-500">{enrollment.course}</p>
            </div>
            <div className="text-right">
              <p className="font-semibold text-slate-950">{enrollment.amount}</p>
              <p className="text-sm text-slate-500">{enrollment.date}</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
