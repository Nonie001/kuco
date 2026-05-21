import type { Metadata } from "next";
import { Check, CreditCard } from "lucide-react";
import { pricingPlans } from "@/lib/constants";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { PageContainer } from "@/components/shared/page-container";
import { SectionHeader } from "@/components/shared/section-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = { title: "ราคา" };

export default function PricingPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="border-b border-slate-200 bg-[linear-gradient(135deg,#ffffff_0%,#f8fafc_55%,#f7f3ea_100%)] py-16">
          <PageContainer>
            <SectionHeader
              eyebrow="Pricing"
              title="เลือก offer ที่เหมาะกับ next step ของคุณ."
              description="เริ่มจากคอร์สเดี่ยว, ซื้อ full bundle หรือทำงานกับเราแบบ coaching sprint."
            />
          </PageContainer>
        </section>
        <section className="section-shell bg-white">
          <PageContainer>
            <div className="grid gap-5 md:grid-cols-3">
              {pricingPlans.map((plan) => (
                <Card key={plan.name} className={plan.featured ? "border-sky-200 bg-sky-50/60 p-6 shadow-xl shadow-slate-200/80" : "p-6"}>
                  <CreditCard className="size-5 text-sky-600" aria-hidden="true" />
                  <h2 className="mt-5 text-xl font-bold text-slate-950">{plan.name}</h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{plan.description}</p>
                  <p className="mt-6 text-4xl font-bold tracking-tight text-slate-950">{plan.price}</p>
                  <ul className="mt-6 grid gap-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-slate-700">
                        <Check className="size-4 text-emerald-600" aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button href="/courses" variant={plan.featured ? "primary" : "secondary"} className="mt-8 w-full">
                    ดูคอร์ส
                  </Button>
                </Card>
              ))}
            </div>
          </PageContainer>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
