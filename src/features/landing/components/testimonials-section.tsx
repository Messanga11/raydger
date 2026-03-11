import { SectionHeader, TestimonialCard } from "@/design-system/components";

export function TestimonialsSection() {
  return (
    <section className="px-5 md:px-[120px] py-20">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeader
          label="TESTIMONIALS"
          title="Loved by motion designers"
          className="mb-20"
        />

        <div className="flex flex-col md:flex-row gap-10">
          <TestimonialCard
            quote={`"Replace this with a real quote from someone who has used Raydger. Keep it genuine and specific — the more concrete the better."`}
            initials="PM"
            name="Paul Messanga"
            role="Developer, Motion Designer"
          />
          <TestimonialCard
            quote={`"Replace this with a real quote from someone who has used Raydger. Keep it genuine and specific — the more concrete the better."`}
            initials="PM"
            name="Paul Messanga"
            role="Developer, Motion Designer"
          />
        </div>
      </div>
    </section>
  );
}
