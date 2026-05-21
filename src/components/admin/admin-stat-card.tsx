import type { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";

export function AdminStatCard({ label, value, icon: Icon }: { label: string; value: string; icon: LucideIcon }) {
  return (
    <Card>
      <Icon className="size-5 text-sky-600" aria-hidden="true" />
      <p className="mt-4 text-3xl font-bold text-slate-950">{value}</p>
      <p className="text-sm text-slate-500">{label}</p>
    </Card>
  );
}
