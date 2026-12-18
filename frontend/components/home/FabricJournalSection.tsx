"use client";

import { FadeIn, ParallaxImage } from "@/components/motion/Reveal";
import { SectionHeading } from "./SectionHeading";

export function FabricJournalSection() {
  return (
    <section className="w-full bg-paper px-6 py-14 md:px-12 md:py-16 lg:px-20 lg:py-[72px]">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <FadeIn className="flex flex-col items-start gap-6 lg:col-span-6">
          <SectionHeading
            eyebrow="A NOTE ON CHOOSING WELL"
            title="Some things are better felt."
          />

          <p className="font-sans text-base font-normal leading-[1.6] text-muted-ink md:text-lg">
            The softness of cotton. The weight of silk. The way a border catches
            the light. Photographs are an introduction; the real discovery
            happens in your hands.
          </p>

          <p className="font-sans text-[15px] font-semibold leading-[1.6] text-ink md:text-base">
            Browse for inspiration here. Explore the actual selection in store.
          </p>
        </FadeIn>

        <FadeIn delay={0.12} className="lg:col-span-6">
          <ParallaxImage
            src="/images/fabric-journal-detail.png"
            alt="Close-up detail of silk and cotton textile weave"
            sizes="(min-width: 1024px) 50vw, 100vw"
            aspectClassName="aspect-[620/360]"
          />
        </FadeIn>
      </div>
    </section>
  );
}
