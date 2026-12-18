"use client";

import { FadeIn } from "@/components/motion/Reveal";

const BRAND_VALUES = [
  "Thoughtfully chosen weaves",
  "Made-to-you tailoring",
  "Always a personal welcome",
];

export function BrandValuesStrip() {
  return (
    <section
      aria-label="Brand values"
      className="w-full border-y border-[#DED8C9] bg-paper px-6 py-6 md:px-12 lg:px-20"
    >
      <FadeIn y={12}>
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:flex-wrap sm:items-center">
          {BRAND_VALUES.map((value, index) => (
            <div key={value} className="flex items-center gap-3">
              {index > 0 ? (
                <span
                  aria-hidden="true"
                  className="hidden size-1.5 rounded-full bg-mustard-deep sm:inline-block"
                />
              ) : null}
              <p className="font-sans text-sm font-medium leading-none tracking-[0.02em] text-ink md:text-[15px]">
                {value}
              </p>
            </div>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}
