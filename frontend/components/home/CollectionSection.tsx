"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { SectionHeading } from "./SectionHeading";

type CollectionCardItem = {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  href: string;
};

const COLLECTION_ITEMS: CollectionCardItem[] = [
  {
    title: "Everyday, beautifully",
    description: "Breathable cottons and easy drapes.",
    imageSrc: "/images/collection-everyday.png",
    imageAlt: "Breathable cotton sarees in warm daylight",
    href: "/services",
  },
  {
    title: "A little celebration",
    description: "Silks with presence, without the fuss.",
    imageSrc: "/images/collection-celebration.png",
    imageAlt: "Festive silk saree with woven border",
    href: "/services",
  },
  {
    title: "The finishing touch",
    description: "Designer blouses with your signature.",
    imageSrc: "/images/collection-finishing.png",
    imageAlt: "Tailored designer blouse detail",
    href: "/services",
  },
];

export function CollectionSection() {
  return (
    <section
      id="collection"
      className="w-full scroll-mt-6 bg-paper px-6 py-14 md:px-12 md:py-16 lg:px-20 lg:py-[72px]"
    >
      <FadeIn>
        <SectionHeading
          eyebrow="THE COLLECTION EDIT"
          title="For every version of you."
          description="A glimpse of what you can discover in store. Feel, try and choose at your own pace."
        />
      </FadeIn>

      <StaggerGroup className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6">
        {COLLECTION_ITEMS.map((item) => (
          <StaggerItem key={item.title}>
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={item.href}
                className="group flex flex-col gap-3.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                <div className="relative aspect-[410/390] w-full overflow-hidden bg-mustard-tint/30">
                  <Image
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                </div>

                <div className="flex flex-col gap-1.5 pt-1 text-ink">
                  <h3 className="font-serif text-[32px] font-normal leading-[1.25]">
                    {item.title}
                  </h3>
                  <p className="font-sans text-[15px] font-normal leading-[1.6] text-muted-ink md:text-base">
                    {item.description}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1.5 font-sans text-[15px] font-medium leading-[1.6] text-ink transition-colors group-hover:text-mustard-deep">
                    Discover in store
                    <ArrowUpRight
                      className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </Link>
            </motion.div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
