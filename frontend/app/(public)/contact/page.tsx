"use client";

import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { NagarButton } from "@/components/NagarButton";
import { SectionHeading } from "@/components/home/SectionHeading";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import {
  FadeIn,
  MouseGlowCard,
  ParallaxImage,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/Reveal";

const GUIDANCE_CARDS = [
  {
    title: "Just browsing?",
    description:
      "You are welcome to take your time. Our team can guide you through textures, drapes and occasions.",
  },
  {
    title: "Planning tailoring?",
    description:
      "Bring your fabric, design reference and a well-fitting garment if you have one. We will discuss the details together.",
  },
  {
    title: "Coming for a fitting?",
    description:
      "Bring your job reference and the garments or accessories you plan to wear with your outfit. Call to confirm your fitting date.",
  },
];

const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=14+Heritage+Lane+Johari+Bazaar+Jaipur+302003";

export default function ContactPage() {
  return (
    <div className="flex w-full flex-col bg-paper text-ink">
      {/* HERO */}
      <section className="w-full bg-paper px-6 py-12 md:px-12 md:py-16 lg:px-20 lg:py-[72px]">
        <FadeIn>
          <SectionHeading
            eyebrow="A LITTLE TIME FOR YOU"
            title="Your next favourite is here."
            description="Come for a browse, bring a tailoring idea or simply stop by to feel the fabrics. We look forward to welcoming you."
          />
        </FadeIn>

        <FadeIn delay={0.12} className="mt-8">
          <ParallaxImage
            src="/images/visit-storefront.png"
            alt="Inside Nagar boutique"
            priority
            sizes="(min-width: 1024px) 90vw, 100vw"
            aspectClassName="aspect-[16/9] lg:aspect-[1280/600]"
          />
        </FadeIn>
      </section>

      {/* FIND NAGAR & ENQUIRY FORM */}
      <section
        id="find-nagar"
        className="w-full border-t border-ink/15 bg-paper px-6 py-14 md:px-12 md:py-16 lg:px-20 lg:py-[72px]"
      >
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Contact Information */}
          <FadeIn className="flex flex-col items-start gap-7 lg:col-span-6">
            <SectionHeading
              eyebrow="FIND NAGAR"
              title="Let's meet in store."
            />

            <div className="flex w-full flex-col gap-6 pt-2">
              <div className="flex items-start gap-3.5">
                <MapPin
                  className="mt-1 size-5 shrink-0 text-mustard-deep"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-1">
                  <p className="font-sans text-xs font-semibold uppercase tracking-[1.5px] text-muted-ink">
                    Address
                  </p>
                  <p className="font-sans text-base leading-[1.6] text-ink md:text-lg">
                    14 Heritage Lane, Johari Bazaar,
                    <br />
                    Jaipur, Rajasthan &ndash; 302003
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Phone
                  className="mt-1 size-5 shrink-0 text-mustard-deep"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-1">
                  <p className="font-sans text-xs font-semibold uppercase tracking-[1.5px] text-muted-ink">
                    Call the store
                  </p>
                  <a
                    href="tel:+919876543210"
                    className="font-sans text-base leading-[1.6] text-ink underline-offset-4 hover:text-mustard-deep hover:underline md:text-lg"
                  >
                    +91 98765 43210
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Mail
                  className="mt-1 size-5 shrink-0 text-mustard-deep"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-1">
                  <p className="font-sans text-xs font-semibold uppercase tracking-[1.5px] text-muted-ink">
                    Email
                  </p>
                  <a
                    href="mailto:hello@nagarboutique.example"
                    className="font-sans text-base leading-[1.6] text-ink underline-offset-4 hover:text-mustard-deep hover:underline md:text-lg"
                  >
                    hello@nagarboutique.example
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock
                  className="mt-1 size-5 shrink-0 text-mustard-deep"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-1">
                  <p className="font-sans text-xs font-semibold uppercase tracking-[1.5px] text-muted-ink">
                    Opening hours
                  </p>
                  <p className="font-sans text-base leading-[1.6] text-ink md:text-lg">
                    Monday to Saturday, 10:00 AM to 7:00 PM
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <NagarButton
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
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

          {/* Enquiry Form */}
          <FadeIn delay={0.12} className="lg:col-span-6">
            <MouseGlowCard className="border border-[#DED8C9] bg-mustard-tint/25 p-7 md:p-10">
              <h3 className="font-serif text-3xl font-normal text-ink md:text-4xl">
                Send Us an Enquiry
              </h3>
              <p className="mt-2 font-sans text-[15px] leading-[1.6] text-muted-ink">
                Tell us a little about what you are looking for. Our team will
                get back to you.
              </p>

              <form
                action="mailto:hello@nagarboutique.example"
                method="post"
                encType="text/plain"
                className="mt-7 space-y-5"
              >
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[1.5px] text-ink"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="Name"
                    required
                    placeholder="Enter your name"
                    className="w-full border-b border-ink/35 bg-transparent py-2.5 font-sans text-[15px] text-ink placeholder:text-muted-ink/70 focus:border-ink focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[1.5px] text-ink"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="Email"
                    required
                    placeholder="Enter your email"
                    className="w-full border-b border-ink/35 bg-transparent py-2.5 font-sans text-[15px] text-ink placeholder:text-muted-ink/70 focus:border-ink focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[1.5px] text-ink"
                  >
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    name="Phone"
                    placeholder="Enter your phone number"
                    className="w-full border-b border-ink/35 bg-transparent py-2.5 font-sans text-[15px] text-ink placeholder:text-muted-ink/70 focus:border-ink focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[1.5px] text-ink"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="Message"
                    required
                    rows={4}
                    placeholder="Tell us how we can help..."
                    className="w-full resize-none border-b border-ink/35 bg-transparent py-2.5 font-sans text-[15px] text-ink placeholder:text-muted-ink/70 focus:border-ink focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="group flex min-h-[48px] w-full items-center justify-between rounded-[4px] bg-ink px-6 py-3.5 font-sans text-sm font-semibold text-paper transition-colors hover:bg-mustard hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
                >
                  <span>Send Enquiry</span>
                  <ArrowUpRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </form>
            </MouseGlowCard>
          </FadeIn>
        </div>
      </section>

      {/* MAKE YOURSELF COMFORTABLE */}
      <section className="w-full bg-mustard-tint px-6 py-14 md:px-12 md:py-16 lg:px-20 lg:py-[72px]">
        <FadeIn>
          <SectionHeading
            eyebrow="MAKE YOURSELF COMFORTABLE"
            title="Bring your questions, too."
          />
        </FadeIn>

        <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {GUIDANCE_CARDS.map((card) => (
            <StaggerItem key={card.title}>
              <MouseGlowCard className="h-full border border-ink/25 bg-paper/55 p-6 md:p-7">
                <div className="flex flex-col gap-3">
                  <h3 className="font-serif text-[30px] font-normal leading-[1.15] text-ink">
                    {card.title}
                  </h3>
                  <p className="font-sans text-[15px] font-normal leading-[1.6] text-ink/85">
                    {card.description}
                  </p>
                </div>
              </MouseGlowCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* TESTIMONIALS */}
      <TestimonialsSection />

      {/* BEFORE YOU SET OUT */}
      <section className="w-full border-t border-ink/15 bg-paper px-6 py-14 md:px-12 md:py-16 lg:px-20 lg:py-[72px]">
        <FadeIn className="flex max-w-2xl flex-col items-start gap-6">
          <h2 className="font-serif text-4xl font-normal leading-[1.08] text-ink md:text-[52px]">
            Before you set out
          </h2>

          <p className="font-sans text-base font-normal leading-[1.6] text-muted-ink md:text-lg">
            Please call +91 98765 43210 to check opening hours (Monday to
            Saturday, 10:00 AM to 7:00 PM), fitting availability or whether a
            particular service can be arranged. Current stock and completion
            dates are confirmed in store.
          </p>

          <NagarButton
            href="tel:+919876543210"
            label="Call the Store"
            variant="secondary"
            icon={<ArrowUpRight className="size-4" aria-hidden="true" />}
          />
        </FadeIn>
      </section>
    </div>
  );
}
