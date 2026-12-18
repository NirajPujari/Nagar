"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { FadeIn, StaggerGroup, StaggerItem } from "@/components/motion/Reveal";
import { SectionHeading } from "./SectionHeading";

type FaqItem = {
  question: string;
  answer: string;
};

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Can I bring my own fabric?",
    answer:
      "Yes. Bring your material and speak to the team about suitability, measurements and your design.",
  },
  {
    question: "Can I see the collection online?",
    answer:
      "This gallery offers inspiration. Visit us to see the current selection, feel the fabric and try your favourites.",
  },
  {
    question: "How do I arrange a fitting?",
    answer:
      "Call +91 98765 43210 to discuss availability. Tailoring timelines and fitting dates are agreed in store.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="w-full bg-paper px-6 py-14 md:px-12 md:py-16 lg:px-20 lg:py-[72px]">
      <FadeIn>
        <SectionHeading
          eyebrow="BEFORE YOU VISIT"
          title="A few helpful things."
        />
      </FadeIn>

      <StaggerGroup className="mt-8 flex flex-col border-b border-[#DED8C9]">
        {FAQ_ITEMS.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <StaggerItem key={item.question}>
              <div className="border-t border-[#DED8C9]">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-mustard-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  <span className="font-sans text-base font-semibold leading-[1.55] text-ink md:text-lg">
                    {item.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    className="shrink-0 text-ink"
                    aria-hidden="true"
                  >
                    <Plus className="size-5" />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 font-sans text-[15px] font-normal leading-[1.6] text-muted-ink md:text-base">
                        {item.answer}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            </StaggerItem>
          );
        })}
      </StaggerGroup>
    </section>
  );
}
