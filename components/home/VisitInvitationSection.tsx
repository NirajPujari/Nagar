"use client";

import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { NagarButton } from "@/components/NagarButton";
import { FadeIn, MouseGlowCard } from "@/components/motion/Reveal";
import { SectionHeading } from "./SectionHeading";

export function VisitInvitationSection() {
  return (
    <section className="w-full bg-mustard-tint px-6 py-14 md:px-12 md:py-16 lg:px-20 lg:py-[72px]">
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
        <FadeIn className="flex flex-col items-start gap-6 lg:col-span-6">
          <SectionHeading
            eyebrow="WE WOULD LOVE TO SEE YOU"
            title="Come in. Find your favourite."
          />

          <p className="max-w-lg font-sans text-base font-normal leading-[1.6] text-ink md:text-lg">
            Feel the fabric, explore the drape and talk through a fit that feels
            like you.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <NagarButton
              href="/contact#find-nagar"
              label="Get Directions"
              icon={<ArrowUpRight className="size-4" aria-hidden="true" />}
            />
            <NagarButton
              href="tel:+919876543210"
              label="Call the Store"
              variant="secondary"
            />
          </div>
        </FadeIn>

        <FadeIn delay={0.12} className="lg:col-span-6">
          <MouseGlowCard className="border border-ink/25 bg-paper/65 p-6 md:p-8">
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-1 size-4 shrink-0 text-mustard-deep"
                  aria-hidden="true"
                />
                <p className="font-sans text-base font-semibold leading-[1.55] text-ink md:text-lg">
                  14 Heritage Lane, Johari Bazaar &middot; Jaipur, RJ - 302003
                </p>
              </div>

              <div className="flex items-start gap-3">
                <Clock
                  className="mt-1 size-4 shrink-0 text-mustard-deep"
                  aria-hidden="true"
                />
                <p className="font-sans text-base font-normal leading-[1.55] text-ink md:text-lg">
                  Monday to Saturday, 10:00 AM to 7:00 PM
                </p>
              </div>

              <div className="flex items-start gap-3">
                <Phone
                  className="mt-1 size-4 shrink-0 text-mustard-deep"
                  aria-hidden="true"
                />
                <a
                  href="tel:+919876543210"
                  className="font-sans text-base font-normal leading-[1.55] text-ink underline-offset-4 hover:text-mustard-deep hover:underline md:text-lg"
                >
                  +91 98765 43210
                </a>
              </div>

              <p className="mt-2 border-t border-ink/15 pt-4 font-sans text-sm font-normal leading-[1.55] text-muted-ink">
                In-store discovery and personal tailoring. Call ahead to check
                fitting availability.
              </p>
            </div>
          </MouseGlowCard>
        </FadeIn>
      </div>
    </section>
  );
}
