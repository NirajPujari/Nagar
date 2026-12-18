"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { NagarButton } from "@/components/NagarButton";
import { ParallaxImage } from "@/components/motion/Reveal";

const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const;

export function HeroSection() {
  return (
    <section className="w-full bg-paper px-6 py-12 md:px-12 md:py-16 lg:px-20 lg:py-[72px]">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col items-start gap-7 lg:col-span-6">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_EDITORIAL, delay: 0.05 }}
            className="font-sans text-xs font-semibold uppercase leading-none tracking-[2px] text-muted-ink sm:text-[13px]"
          >
            THE SAREE. THE STITCH. THE STORY.
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: EASE_EDITORIAL, delay: 0.14 }}
            className="font-serif text-5xl font-normal leading-[1.06] text-ink sm:text-6xl lg:text-[84px]"
          >
            <span className="block">Woven with care.</span>
            <span className="block">Worn with joy.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE_EDITORIAL, delay: 0.24 }}
            className="max-w-xl font-sans text-base font-normal leading-[1.6] text-muted-ink md:text-lg"
          >
            A saree for your moments. A fit that feels like you. Discover
            beautiful Indian weaves and personal tailoring at Nagar.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_EDITORIAL, delay: 0.34 }}
            className="flex flex-wrap items-center gap-5"
          >
            <NagarButton
              href="/visit"
              label="Visit Our Store"
              icon={<ArrowUpRight className="size-4" aria-hidden="true" />}
            />
            <NagarButton
              href="#collection"
              label="Explore our world"
              variant="text"
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, ease: EASE_EDITORIAL, delay: 0.44 }}
            className="font-sans text-xs font-normal uppercase leading-[1.55] tracking-[1.5px] text-muted-ink"
          >
            IN-STORE DISCOVERY &middot; PERSONAL ATTENTION
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: EASE_EDITORIAL, delay: 0.18 }}
          className="flex flex-col gap-3 lg:col-span-6"
        >
          <ParallaxImage
            src="/images/hero-weave.png"
            alt="Close-up editorial photograph of a handwoven saree drape"
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            aspectClassName="aspect-[608/640]"
          />
          <p className="font-sans text-xs font-normal leading-[1.55] text-muted-ink sm:text-[13px]">
            A closer look at the beauty of a weave.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
