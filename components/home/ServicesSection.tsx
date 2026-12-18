"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  FadeIn,
  MouseGlowCard,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/Reveal";
import { SectionHeading } from "./SectionHeading";

type ServiceItem = {
  number: string;
  title: string;
  description: string;
  href: string;
};

const SERVICES: ServiceItem[] = [
  {
    number: "01",
    title: "Sarees",
    description: "Everyday ease to occasion-ready weaves.",
    href: "/services",
  },
  {
    number: "02",
    title: "Designer blouses",
    description: "Considered details. A fit that is yours.",
    href: "/services",
  },
  {
    number: "03",
    title: "Suits",
    description: "Beautifully coordinated, thoughtfully fitted.",
    href: "/services",
  },
  {
    number: "04",
    title: "Alterations",
    description: "Small adjustments that make all the difference.",
    href: "/services",
  },
  {
    number: "05",
    title: "Fall & pico",
    description: "A neat finish for a beautiful drape.",
    href: "/services",
  },
  {
    number: "06",
    title: "Custom tailoring",
    description: "From your idea to your favourite garment.",
    href: "/services",
  },
];

export function ServicesSection() {
  return (
    <section className="w-full bg-mustard-tint px-6 py-14 md:px-12 md:py-16 lg:px-20 lg:py-[72px]">
      <FadeIn>
        <SectionHeading
          eyebrow="WHAT WE DO"
          title="From finding it to fitting it."
          description="One neighbourhood boutique for your sarees, everyday favourites and thoughtful finishing touches."
        />
      </FadeIn>

      <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service) => (
          <StaggerItem key={service.title}>
            <Link
              href={service.href}
              className="block h-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <MouseGlowCard className="h-full min-h-[212px] border border-ink/15 bg-paper/55 p-6 transition-colors hover:border-ink/30 hover:bg-paper">
                <div className="flex flex-col gap-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-sans text-2xl font-semibold leading-[1.3] text-ink">
                      {service.title}
                    </h3>
                    <span className="font-serif text-lg text-mustard-deep">
                      {service.number}
                    </span>
                  </div>
                  <p className="font-sans text-[15px] font-normal leading-[1.6] text-ink/85 md:text-base">
                    {service.description}
                  </p>
                </div>

                <span className="mt-6 inline-flex items-center gap-1.5 font-sans text-[15px] font-semibold leading-none text-ink transition-colors group-hover:text-mustard-deep">
                  Explore service
                  <ArrowUpRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </MouseGlowCard>
            </Link>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
