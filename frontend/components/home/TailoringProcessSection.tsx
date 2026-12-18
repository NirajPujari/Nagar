"use client";

import { FadeIn, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { SectionHeading } from "./SectionHeading";

type ProcessStep = {
  number: string;
  title: string;
  description: string;
};

const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Bring your inspiration",
    description:
      "A reference, a favourite piece or simply an idea. We will talk through what you have in mind.",
  },
  {
    number: "02",
    title: "Make it yours",
    description:
      "Choose the fabric and details. Measurements are taken in store, with room for your comfort.",
  },
  {
    number: "03",
    title: "Try, refine, enjoy",
    description:
      "Agree on a fitting and collection date with our team. The finishing touches are personal.",
  },
];

export function TailoringProcessSection() {
  return (
    <section className="w-full bg-paper px-6 py-14 md:px-12 md:py-16 lg:px-20 lg:py-[72px]">
      <FadeIn>
        <SectionHeading
          eyebrow="TAILORED TO YOU"
          title="Your idea. Our careful hands."
        />
      </FadeIn>

      <StaggerGroup className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
        {PROCESS_STEPS.map((step) => (
          <StaggerItem key={step.number}>
            <div className="flex flex-col border-t border-ink/20 pt-5">
              <span className="font-serif text-[44px] font-normal leading-[1.15] text-mustard-deep">
                {step.number}
              </span>
              <h3 className="mt-2 font-sans text-xl font-semibold leading-[1.4] text-ink md:text-2xl">
                {step.title}
              </h3>
              <p className="mt-3 font-sans text-[15px] font-normal leading-[1.6] text-muted-ink md:text-base">
                {step.description}
              </p>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
