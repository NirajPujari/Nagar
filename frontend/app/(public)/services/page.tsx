"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Scissors, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { NagarButton } from "@/components/NagarButton";
import { SectionHeading } from "@/components/home/SectionHeading";
import { VisitInvitationSection } from "@/components/home/VisitInvitationSection";
import {
  FadeIn,
  MouseGlowCard,
  ParallaxImage,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  "All inspiration",
  "Sarees",
  "Blouses",
  "Suits",
  "Alterations",
  "Tailoring",
] as const;

type Category = (typeof CATEGORIES)[number];

type GalleryItem = {
  title: string;
  category: Exclude<Category, "All inspiration">;
  subtitle: string;
  image: string;
  description: string;
};

const GALLERY_ITEMS: GalleryItem[] = [
  {
    title: "Handloom cottons",
    category: "Sarees",
    subtitle: "Soft texture. Everyday ease.",
    image: "/images/gallery-cottons.png",
    description:
      "Breathable weaves and gentle borders chosen for everyday comfort. Visit us in store to feel the weight and drape of each cotton saree.",
  },
  {
    title: "Celebration silks",
    category: "Sarees",
    subtitle: "Woven borders made for your moments.",
    image: "/images/gallery-silks.png",
    description:
      "Silks with presence, without the fuss. Explore rich colours and traditional weaves curated for weddings, festivals, and family gatherings.",
  },
  {
    title: "A considered neckline",
    category: "Blouses",
    subtitle: "Made-to-measure designer blouses.",
    image: "/images/gallery-blouse.png",
    description:
      "From a simple everyday neckline to a special-occasion detail, we shape every blouse around your measurements and comfort.",
  },
  {
    title: "Everyday elegance",
    category: "Suits",
    subtitle: "Coordinated sets, fitted for comfort.",
    image: "/images/gallery-suits.png",
    description:
      "Thoughtfully coordinated suit sets tailored to sit cleanly and move easily through your day.",
  },
  {
    title: "The right little change",
    category: "Alterations",
    subtitle: "Sleeves, lengths and fit refinements.",
    image: "/images/gallery-alterations.png",
    description:
      "Small adjustments that make a favourite garment feel like it was made for you from the start.",
  },
  {
    title: "Made around you",
    category: "Tailoring",
    subtitle: "From design reference to final fitting.",
    image: "/images/gallery-tailoring.png",
    description:
      "Bring a reference, a favourite piece, or an idea. We guide fabric choices, measurements, and finishing details together.",
  },
];

const SERVICES = [
  {
    number: "01",
    title: "Sarees",
    description:
      "Discover beautiful sarees for everyday moments, celebrations and special occasions.",
    details:
      "Explore sarees for different occasions, personal styles and everyday elegance. Visit Nagar to discover the collection and find something that feels right for you.",
  },
  {
    number: "02",
    title: "Designer blouses",
    description:
      "Thoughtfully designed blouses with details and fits that complement your style.",
    details:
      "A blouse can transform the look of a saree. Share your preferred style, design ideas and fitting requirements with us.",
  },
  {
    number: "03",
    title: "Suits",
    description:
      "Beautifully coordinated suits, tailored with attention to comfort and detail.",
    details:
      "Discover suit styles for everyday wear and special occasions. Talk with us about the look, comfort and details you have in mind.",
  },
  {
    number: "04",
    title: "Alterations",
    description:
      "Personalized adjustments to help your garments fit just the way you like.",
    details:
      "Sometimes small adjustments make all the difference. Discuss your garment and the changes you would like with our team.",
  },
  {
    number: "05",
    title: "Fall & pico",
    description:
      "Neat finishing touches that make your saree ready for a beautiful drape.",
    details:
      "Give your saree a neat, finished look with fall and pico work. Visit us to discuss the finishing your saree needs.",
  },
  {
    number: "06",
    title: "Custom tailoring",
    description:
      "Bring your ideas to life with garments tailored to your preferences.",
    details:
      "Have an idea for an outfit? Share your preferences, inspiration and requirements so we can discuss bringing your vision to life.",
  },
];

const FOCUS_ROWS = [
  {
    label: "Bring along",
    text: "Your saree or fabric, any design references and a blouse whose fit you like.",
  },
  {
    label: "We will discuss",
    text: "Neckline, sleeves, lining, fastening, measurements and fabric suitability.",
  },
  {
    label: "Before you leave",
    text: "Confirm the design, fitting date and collection plan with the team. Prices and timing are discussed in store.",
  },
];

const SUPPORTING_SERVICES = [
  {
    title: "Fall & pico",
    description:
      "A clean edge and a considered fall help your saree drape beautifully. Bring your saree for an in-store assessment.",
  },
  {
    title: "Alterations & repairs",
    description:
      "Bring the garment and tell us what needs changing. We will explain what is possible before work begins.",
  },
];

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] =
    useState<Category>("All inspiration");
  const [selectedService, setSelectedService] = useState<
    (typeof SERVICES)[number] | null
  >(null);
  const [selectedGallery, setSelectedGallery] = useState<GalleryItem | null>(
    null,
  );

  const filteredGallery =
    activeCategory === "All inspiration"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const isPopupOpen = Boolean(selectedService || selectedGallery);

  function closePopup() {
    setSelectedService(null);
    setSelectedGallery(null);
  }

  useEffect(() => {
    if (!isPopupOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closePopup();
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isPopupOpen]);

  return (
    <div className="flex w-full flex-col bg-paper text-ink">
      {/* HERO & FILTERABLE GALLERY (THE NAGAR EDIT) */}
      <section className="w-full bg-paper px-6 py-12 md:px-12 md:py-16 lg:px-20 lg:py-[72px]">
        <FadeIn>
          <SectionHeading
            eyebrow="THE NAGAR EDIT"
            title="Beautiful things. Thoughtfully finished."
            description="Explore the weaves, silhouettes and small details we love. A gallery for inspiration — the current selection is waiting in store."
          />
        </FadeIn>

        {/* Category Filter Tabs */}
        <FadeIn delay={0.1}>
          <div
            role="tablist"
            aria-label="Gallery categories"
            className="mt-8 flex flex-wrap items-center gap-2.5"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    "rounded-[4px] px-3.5 py-2 font-sans text-xs font-semibold tracking-[0.02em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:text-[13px]",
                    isActive
                      ? "border border-mustard bg-mustard-tint text-ink"
                      : "border border-ink/25 bg-transparent text-ink hover:bg-ink hover:text-paper",
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </FadeIn>

        {/* Responsive Image Gallery */}
        <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          <AnimatePresence mode="popLayout">
            {filteredGallery.map((item) => (
              <motion.button
                key={item.title}
                layout
                type="button"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                onClick={() => setSelectedGallery(item)}
                aria-label={`View ${item.title}`}
                className="group flex flex-col gap-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
              >
                <div className="relative aspect-[410/430] w-full overflow-hidden bg-mustard-tint/30">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                </div>

                <div className="flex flex-col gap-1 pt-1">
                  <h3 className="font-serif text-[30px] font-normal leading-[1.25] text-ink">
                    {item.title}
                  </h3>
                  <p className="font-sans text-[15px] font-normal leading-[1.6] text-muted-ink">
                    <span className="font-medium text-ink">
                      {item.category}
                    </span>{" "}
                    &middot; {item.subtitle}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1.5 font-sans text-[15px] font-medium leading-[1.6] text-ink transition-colors group-hover:text-mustard-deep">
                    Ask in store
                    <ArrowUpRight
                      className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>

        <p className="mt-8 font-sans text-xs font-normal leading-[1.55] text-muted-ink sm:text-[13px]">
          Gallery images are illustrative. Fabrics, designs and availability
          vary in store. No online orders.
        </p>
      </section>

      {/* SERVICE IN FOCUS · DESIGNER BLOUSES */}
      <section className="w-full bg-mustard-tint px-6 py-14 md:px-12 md:py-16 lg:px-20 lg:py-[72px]">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <FadeIn className="lg:col-span-6">
            <ParallaxImage
              src="/images/service-blouses-focus.png"
              alt="Tailored designer blouse craftsmanship at Nagar"
              sizes="(min-width: 1024px) 50vw, 100vw"
              aspectClassName="aspect-[616/520]"
            />
          </FadeIn>

          <FadeIn
            delay={0.1}
            className="flex flex-col items-start gap-6 lg:col-span-6"
          >
            <SectionHeading
              eyebrow="SERVICE IN FOCUS · DESIGNER BLOUSES"
              title="A blouse that feels like yours."
            />

            <p className="font-sans text-base font-normal leading-[1.6] text-ink md:text-lg">
              From a simple everyday neckline to a special-occasion detail, we
              work with you on shape, comfort and finish.
            </p>

            <div className="flex w-full flex-col gap-5 border-y border-ink/20 py-5">
              {FOCUS_ROWS.map((row) => (
                <div key={row.label} className="flex flex-col gap-1">
                  <h3 className="font-sans text-[15px] font-semibold leading-[1.55] text-ink">
                    {row.label}
                  </h3>
                  <p className="font-sans text-[15px] font-normal leading-[1.55] text-muted-ink">
                    {row.text}
                  </p>
                </div>
              ))}
            </div>

            <NagarButton
              href="/contact"
              label="Discuss your design"
              icon={<ArrowUpRight className="size-4" aria-hidden="true" />}
            />
          </FadeIn>
        </div>
      </section>

      {/* INTERACTIVE SERVICES GRID */}
      <section
        id="services"
        className="w-full bg-paper px-6 py-14 md:px-12 md:py-16 lg:px-20 lg:py-[72px]"
      >
        <FadeIn>
          <SectionHeading
            eyebrow="WHAT WE OFFER"
            title="Thoughtful services, beautiful results."
            description="Every garment deserves attention. Select any service to read how we work with you in store."
          />
        </FadeIn>

        <StaggerGroup className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <StaggerItem key={service.number}>
              <button
                type="button"
                onClick={() => setSelectedService(service)}
                className="block h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                <MouseGlowCard className="h-full min-h-[220px] border border-[#DED8C9] bg-paper p-6 transition-colors hover:bg-mustard-tint/35">
                  <div className="flex w-full flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="font-serif text-2xl text-mustard-deep">
                        {service.number}
                      </span>
                      <Scissors
                        className="size-4 text-ink/60"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-sans text-xl font-semibold leading-[1.3] text-ink md:text-2xl">
                      {service.title}
                    </h3>
                    <p className="font-sans text-[15px] font-normal leading-[1.6] text-muted-ink">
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
              </button>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* CARE IN THE DETAILS */}
      <section className="w-full border-t border-ink/15 bg-paper px-6 py-14 md:px-12 md:py-16 lg:px-20 lg:py-[72px]">
        <FadeIn>
          <SectionHeading
            eyebrow="CARE IN THE DETAILS"
            title="A complete finish."
          />
        </FadeIn>

        <StaggerGroup className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SUPPORTING_SERVICES.map((item) => (
            <StaggerItem key={item.title}>
              <MouseGlowCard className="h-full border border-ink/25 bg-mustard-tint/20 p-6 md:p-8">
                <div className="flex flex-col gap-3">
                  <h3 className="font-serif text-[32px] font-normal leading-[1.15] text-ink">
                    {item.title}
                  </h3>
                  <p className="font-sans text-base font-normal leading-[1.6] text-muted-ink">
                    {item.description}
                  </p>
                </div>
              </MouseGlowCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* VISIT INVITATION */}
      <VisitInvitationSection />

      {/* SHARED DETAIL MODAL */}
      <AnimatePresence>
        {isPopupOpen ? (
          <motion.div
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closePopup}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-xs md:p-8"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedService?.title || selectedGallery?.title}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative my-auto w-full max-w-4xl overflow-hidden border border-[#DED8C9] bg-paper shadow-2xl"
            >
              <button
                type="button"
                onClick={closePopup}
                aria-label="Close dialog"
                className="absolute top-4 right-4 z-20 flex size-11 items-center justify-center border border-ink/20 bg-paper text-ink transition-colors hover:bg-mustard"
              >
                <X className="size-5" aria-hidden="true" />
              </button>

              {selectedService ? (
                <div className="grid md:grid-cols-2">
                  <div className="flex min-h-[260px] flex-col justify-between bg-mustard-tint p-8 md:min-h-[460px] md:p-12">
                    <span className="font-serif text-5xl text-mustard-deep">
                      {selectedService.number}
                    </span>
                    <div>
                      <p className="mb-3 font-sans text-xs font-semibold uppercase tracking-[2px] text-mustard-deep">
                        NAGAR SERVICES
                      </p>
                      <h2 className="font-serif text-4xl leading-tight text-ink md:text-5xl">
                        {selectedService.title}
                      </h2>
                    </div>
                  </div>

                  <div className="flex flex-col justify-center p-8 md:p-12">
                    <p className="font-sans text-xs font-semibold uppercase tracking-[2px] text-mustard-deep">
                      THOUGHTFULLY CREATED
                    </p>
                    <h3 className="mt-4 font-serif text-3xl leading-snug text-ink">
                      {selectedService.description}
                    </h3>
                    <div className="my-6 h-px w-16 bg-mustard-deep" />
                    <p className="font-sans text-[15px] leading-[1.7] text-muted-ink">
                      {selectedService.details}
                    </p>
                    <div className="mt-8">
                      <Link
                        href="/contact"
                        onClick={closePopup}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] bg-mustard px-6 py-3 font-sans text-sm font-semibold text-ink transition-colors hover:bg-mustard/90"
                      >
                        Enquire About This Service
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              ) : null}

              {selectedGallery ? (
                <div className="grid md:grid-cols-2">
                  <div className="relative aspect-[4/5] min-h-[280px] bg-mustard-tint md:min-h-[480px]">
                    <Image
                      src={selectedGallery.image}
                      alt={selectedGallery.title}
                      fill
                      sizes="(min-width: 768px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="flex flex-col justify-center p-8 md:p-12">
                    <p className="font-sans text-xs font-semibold uppercase tracking-[2px] text-mustard-deep">
                      {selectedGallery.category}
                    </p>
                    <h2 className="mt-4 font-serif text-4xl leading-tight text-ink md:text-5xl">
                      {selectedGallery.title}
                    </h2>
                    <div className="my-6 h-px w-16 bg-mustard-deep" />
                    <p className="font-sans text-[15px] leading-[1.7] text-muted-ink">
                      {selectedGallery.description}
                    </p>
                    <div className="mt-8">
                      <Link
                        href="/contact"
                        onClick={closePopup}
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] bg-mustard px-6 py-3 font-sans text-sm font-semibold text-ink transition-colors hover:bg-mustard/90"
                      >
                        Get in Touch
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              ) : null}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
