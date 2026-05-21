import { stats } from "@/lib/mock-data";
import { PageContainer } from "@/components/shared/page-container";

export function StatsSection() {
  return (
    <section className="py-10">
      <PageContainer>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <stat.icon className="size-5 text-sky-600" aria-hidden="true" />
              <p className="mt-4 text-3xl font-bold text-slate-950">{stat.value}</p>
              <p className="mt-1 text-sm text-slate-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
