"use client";

import { ArrowUpRight } from "lucide-react";
import { NagarButton } from "@/components/NagarButton";
import { FadeIn, ParallaxImage } from "@/components/motion/Reveal";
import { SectionHeading } from "./SectionHeading";

export function BrandStorySection() {
  return (
    <section className="w-full bg-paper px-6 py-14 md:px-12 md:py-16 lg:px-20 lg:py-[72px]">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <FadeIn className="lg:col-span-6">
          <ParallaxImage
            src="/images/brand-story-craft.png"
            alt="Inside the Nagar boutique showing careful tailoring craft"
            sizes="(min-width: 1024px) 50vw, 100vw"
            aspectClassName="aspect-[616/460]"
          />
        </FadeIn>

        <FadeIn delay={0.12} className="flex flex-col items-start gap-6 lg:col-span-6">
          <SectionHeading
            eyebrow="A PERSONAL KIND OF BOUTIQUE"
            title="Good clothes begin with a conversation."
          />

          <p className="font-sans text-base font-normal leading-[1.6] text-muted-ink md:text-lg">
            At Nagar, we make space for the details: how a saree falls, where a
            sleeve sits, what makes you feel comfortable. Browse our selection,
            bring your ideas and let us help you find your own way to wear them.
          </p>

          <NagarButton
            href="/visit"
            label="Meet us in store"
            variant="text"
            icon={<ArrowUpRight className="size-4" aria-hidden="true" />}
          />
        </FadeIn>
      </div>
    </section>
  );
}
