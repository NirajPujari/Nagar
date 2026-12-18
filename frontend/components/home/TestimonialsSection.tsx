"use client";

import {
  FadeIn,
  MouseGlowCard,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/Reveal";
import { SectionHeading } from "./SectionHeading";

type SampleQuote = {
  label: string;
  quote: string;
};

const SAMPLE_QUOTES: SampleQuote[] = [
  {
    label: "ILLUSTRATIVE / SAMPLE QUOTE · NOT A VERIFIED REVIEW",
    quote:
      "“I could take my time, feel every fabric and find a saree that felt like me.”",
  },
  {
    label: "ILLUSTRATIVE / SAMPLE QUOTE · NOT A VERIFIED REVIEW",
    quote:
      "“The little adjustments made such a difference. It felt thoughtfully made for me.”",
  },
];

export function TestimonialsSection() {
  return (
    <section className="w-full bg-paper px-6 py-14 md:px-12 md:py-16 lg:px-20 lg:py-[72px]">
      <FadeIn>
        <SectionHeading
          eyebrow="THE FEELING WE HOPE TO CREATE"
          title="A warm welcome. A lovely fit."
          description="Illustrative testimonials below show the intended tone, not verified customer experiences."
        />
      </FadeIn>

      <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {SAMPLE_QUOTES.map((item) => (
          <StaggerItem key={item.quote}>
            <MouseGlowCard className="h-full border border-[#DED8C9] bg-white/40 p-6 md:p-8">
              <figure className="flex h-full flex-col justify-between gap-6">
                <figcaption className="font-sans text-xs font-medium uppercase leading-[1.55] tracking-[1px] text-muted-ink">
                  {item.label}
                </figcaption>
                <blockquote className="font-serif text-2xl font-normal leading-[1.18] text-ink md:text-[32px] md:leading-[1.12]">
                  {item.quote}
                </blockquote>
              </figure>
            </MouseGlowCard>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
