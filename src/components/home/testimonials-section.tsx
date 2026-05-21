import { Star } from "lucide-react";
import { testimonials } from "@/lib/mock-data";
import { Card } from "@/components/ui/card";
import { PageContainer } from "@/components/shared/page-container";
import { SectionHeader } from "@/components/shared/section-header";

export function TestimonialsSection() {
  return (
    <section className="py-16">
      <PageContainer>
        <SectionHeader title="นักเรียนชอบความตรงและ practical." description="บทเรียนชัด template ใช้ได้จริง และไม่มี fake guru energy." />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name}>
              <div className="flex gap-1 text-blue-600">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="size-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <blockquote className="mt-5 text-sm leading-6 text-zinc-700">&ldquo;{testimonial.quote}&rdquo;</blockquote>
              <p className="mt-5 font-semibold">{testimonial.name}</p>
              <p className="text-sm text-zinc-500">{testimonial.role}</p>
            </Card>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
