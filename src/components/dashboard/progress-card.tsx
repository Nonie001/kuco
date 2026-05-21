import { ChartNoAxesCombined } from "lucide-react";
import { Card } from "@/components/ui/card";

export function ProgressCard({ label, value, helper }: { label: string; value: string; helper: string }) {
  return (
    <Card>
      <ChartNoAxesCombined className="size-5 text-sky-600" aria-hidden="true" />
      <p className="mt-4 text-2xl font-bold text-slate-950">{value}</p>
      <p className="text-sm font-semibold text-slate-800">{label}</p>
      <p className="mt-2 text-xs text-slate-500">{helper}</p>
    </Card>
  );
}
