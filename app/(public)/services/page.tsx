
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, Scissors, X } from "lucide-react";

const services = [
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
    title: "Designer Blouses",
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
    title: "Fall & Pico",
    description:
      "Neat finishing touches that make your saree ready for a beautiful drape.",
    details:
      "Give your saree a neat, finished look with fall and pico work. Visit us to discuss the finishing your saree needs.",
  },
  {
    number: "06",
    title: "Custom Tailoring",
    description:
      "Bring your ideas to life with garments tailored to your preferences.",
    details:
      "Have an idea for an outfit? Share your preferences, inspiration and requirements so we can discuss bringing your vision to life.",
  },
];

const gallery = [
  {
    title: "The Art of Weaving",
    category: "FABRIC & DETAIL",
    image: "/images/hero-weave.png",
    position: "center",
    description:
      "Every thread contributes to the beauty of a textile. Discover the textures, patterns and details that make Indian fabrics special.",
  },
  {
    title: "Made for Celebrations",
    category: "COLLECTION",
    image: "/images/collection-celebration.png",
    position: "center",
    description:
      "Special occasions deserve something memorable. Explore the colours, elegance and beauty of festive Indian fashion.",
  },
  {
    title: "Everyday Elegance",
    category: "COLLECTION",
    image: "/images/collection-everyday.png",
    position: "center",
    description:
      "Style does not need a special occasion. Celebrate the beauty of textiles and outfits made for everyday moments.",
  },
  {
    title: "The Finishing Touch",
    category: "CRAFTSMANSHIP",
    image: "/images/collection-finishing.png",
    position: "center",
    description:
      "The smallest details can make a beautiful difference. Appreciate the finishing touches that complete a garment.",
  },
  {
    title: "A Story of Craft",
    category: "OUR STORY",
    image: "/images/brand-story-craft.png",
    position: "center",
    description:
      "A celebration of craftsmanship, thoughtful details and the timeless appeal of Indian textiles.",
  },
  {
    title: "Details That Matter",
    category: "FABRIC JOURNAL",
    image: "/images/fabric-journal-detail.png",
    position: "center",
    description:
      "Look closer at the textures, colours and details that give every fabric its own character.",
  },
];

const process = [
  {
    number: "01",
    title: "Discover",
    description:
      "Tell us what you are looking for and explore the possibilities with us.",
  },
  {
    number: "02",
    title: "Select",
    description:
      "Choose fabrics, designs and details that reflect your personal style.",
  },
  {
    number: "03",
    title: "Create",
    description:
      "Our tailoring process brings your selection and preferences together.",
  },
  {
    number: "04",
    title: "Perfect",
    description:
      "We focus on the finishing touches to make your garment feel complete.",
  },
];

export default function ServicesPage() {
  const [selectedService, setSelectedService] =
    useState<(typeof services)[number] | null>(null);

  const [selectedGallery, setSelectedGallery] =
    useState<(typeof gallery)[number] | null>(null);

  const isPopupOpen = Boolean(selectedService || selectedGallery);

  function closePopup() {
    setSelectedService(null);
    setSelectedGallery(null);
  }

  useEffect(() => {
    if (!isPopupOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closePopup();
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isPopupOpen]);

  return (
    <div className="w-full bg-paper text-ink">

      {/* HERO SECTION */}
      <section className="px-6 py-20 md:px-12 md:py-28 lg:px-20">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-5 text-xs font-semibold tracking-[4px] text-mustard-deep">
            THE NAGAR EXPERIENCE
          </p>

          <h1 className="font-serif text-5xl font-normal leading-tight md:text-7xl">
            Services & Gallery
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-muted-ink md:text-lg">
            From finding the perfect fabric to the final finishing touch,
            discover thoughtful services and craftsmanship that make every
            detail special.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="#services"
              className="inline-flex items-center gap-2 bg-mustard px-7 py-4 text-sm font-semibold transition-colors hover:bg-mustard-deep"
            >
              Explore Services <ArrowRight size={17} />
            </Link>

            <Link
              href="#gallery"
              className="inline-flex items-center gap-2 border border-ink px-7 py-4 text-sm font-semibold transition-colors hover:bg-ink hover:text-paper"
            >
              View Gallery <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* INTRODUCTION IMAGE */}
      <section className="px-6 pb-20 md:px-12 lg:px-20">
        <div className="relative mx-auto flex h-[350px] max-w-7xl items-center justify-center overflow-hidden bg-[#FAF8F2] md:h-[550px]">
          <Image
            src="/images/hero-weave.png"
            alt="Nagar saree and textile collection"
            fill
            priority
            sizes="100vw"
            className="object-contain"
          />
        </div>

        <p className="mt-4 text-right text-xs tracking-[2px] text-muted-ink">
          CRAFTED WITH CARE. FINISHED WITH DETAIL.
        </p>
      </section>

      {/* SERVICES SECTION */}
      <section
        id="services"
        className="bg-mustard-tint px-6 py-20 md:px-12 md:py-24 lg:px-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-2xl">
            <p className="mb-4 text-xs font-semibold tracking-[3px] text-mustard-deep">
              WHAT WE OFFER
            </p>

            <h2 className="font-serif text-4xl font-normal md:text-6xl">
              Thoughtful services, beautiful results.
            </h2>

            <p className="mt-5 leading-7 text-muted-ink">
              Every garment deserves attention. Explore the services available
              at Nagar, created around your style and needs.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <button
                key={service.number}
                type="button"
                onClick={() => setSelectedService(service)}
                className="group flex min-h-[240px] flex-col justify-between border border-ink/30 bg-paper/60 p-7 text-left transition-all duration-300 hover:-translate-y-1 hover:bg-paper"
              >
                <div className="w-full">
                  <div className="mb-7 flex items-center justify-between">
                    <span className="font-serif text-2xl text-mustard-deep">
                      {service.number}
                    </span>

                    <Scissors
                      size={20}
                      strokeWidth={1.4}
                      className="text-ink/60"
                    />
                  </div>

                  <h3 className="font-sans text-xl font-semibold">
                    {service.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted-ink">
                    {service.description}
                  </p>
                </div>

                <span className="mt-6 flex w-full items-center justify-between text-sm font-semibold">
                  <span>Explore Service</span>

                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY SECTION */}
      <section
        id="gallery"
        className="px-6 py-20 md:px-12 md:py-24 lg:px-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="mb-4 text-xs font-semibold tracking-[3px] text-mustard-deep">
                A VISUAL JOURNAL
              </p>

              <h2 className="font-serif text-4xl md:text-6xl">
                A closer look at Nagar.
              </h2>
            </div>

            <p className="max-w-md text-sm leading-7 text-muted-ink">
              A collection of textures, colours and thoughtful details that
              celebrate the beauty of Indian textiles and craftsmanship.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setSelectedGallery(item)}
                aria-label={`View ${item.title}`}
                className="group w-full text-left"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-mustard-tint">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    style={{ objectPosition: item.position }}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                <p className="mt-5 text-[10px] font-semibold tracking-[3px] text-mustard-deep">
                  {item.category}
                </p>

                <div className="mt-2 flex items-center justify-between gap-3">
                  <h3 className="font-serif text-2xl">{item.title}</h3>

                  <ArrowUpRight
                    size={19}
                    className="shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>

                <p className="mt-2 text-xs text-muted-ink">
                  Click to explore
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="bg-ink px-6 py-20 text-paper md:px-12 md:py-24 lg:px-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 max-w-2xl">
            <p className="mb-4 text-xs font-semibold tracking-[3px] text-mustard">
              HOW WE WORK
            </p>

            <h2 className="font-serif text-4xl md:text-6xl">
              From your idea to the final detail.
            </h2>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {process.map((step) => (
              <div key={step.number} className="border-t border-paper/30 pt-6">
                <span className="font-serif text-3xl text-mustard">
                  {step.number}
                </span>

                <h3 className="mt-5 font-serif text-3xl">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-paper/70">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 py-24 text-center md:px-12 md:py-28">
        <p className="mb-4 text-xs font-semibold tracking-[3px] text-mustard-deep">
          YOUR NAGAR STORY BEGINS HERE
        </p>

        <h2 className="font-serif text-4xl md:text-6xl">
          Come visit us.
        </h2>

        <p className="mx-auto mt-5 max-w-xl leading-7 text-muted-ink">
          Explore our collections, discover our services and let us help you
          find something that feels uniquely yours.
        </p>

        <Link
          href="/visit"
          className="mt-9 inline-flex items-center gap-3 bg-mustard px-8 py-4 text-sm font-semibold transition-colors hover:bg-mustard-deep"
        >
          Visit Our Store <ArrowUpRight size={17} />
        </Link>
      </section>

      {/* SHARED POPUP FOR SERVICES AND GALLERY */}
      {isPopupOpen && (
        <div
          role="presentation"
          onClick={closePopup}
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm md:p-8"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedService?.title || selectedGallery?.title}
            onClick={(event) => event.stopPropagation()}
            className="relative my-auto w-full max-w-4xl overflow-hidden bg-paper shadow-2xl animate-in fade-in zoom-in-95 duration-200"
          >
            <button
              type="button"
              onClick={closePopup}
              aria-label="Close popup"
              className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center bg-paper text-ink shadow-md transition-colors hover:bg-mustard"
            >
              <X size={22} />
            </button>

            {/* SERVICE POPUP */}
            {selectedService && (
              <div className="grid md:grid-cols-2">
                <div className="flex min-h-[280px] flex-col justify-between bg-mustard-tint p-8 md:min-h-[480px] md:p-12">
                  <span className="font-serif text-5xl text-mustard-deep">
                    {selectedService.number}
                  </span>

                  <div>
                    <p className="mb-4 text-xs font-semibold tracking-[3px] text-mustard-deep">
                      NAGAR SERVICES
                    </p>

                    <h2 className="font-serif text-4xl leading-tight md:text-5xl">
                      {selectedService.title}
                    </h2>
                  </div>
                </div>

                <div className="flex flex-col justify-center p-8 md:p-12">
                  <p className="text-xs font-semibold tracking-[3px] text-mustard-deep">
                    THOUGHTFULLY CREATED
                  </p>

                  <h3 className="mt-5 font-serif text-3xl leading-snug">
                    {selectedService.description}
                  </h3>

                  <div className="my-7 h-px w-16 bg-mustard-deep" />

                  <p className="text-sm leading-8 text-muted-ink">
                    {selectedService.details}
                  </p>

                  <Link
                    href="/contact"
                    onClick={closePopup}
                    className="mt-9 inline-flex w-fit items-center gap-3 bg-mustard px-7 py-4 text-sm font-semibold transition-colors hover:bg-mustard-deep"
                  >
                    Enquire About This Service
                    <ArrowUpRight size={17} />
                  </Link>
                </div>
              </div>
            )}

            {/* GALLERY POPUP */}
            {selectedGallery && (
              <div className="grid md:grid-cols-2">
                <div className="relative aspect-[4/5] min-h-[280px] bg-mustard-tint md:min-h-[520px]">
                  <Image
                    src={selectedGallery.image}
                    alt={selectedGallery.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    style={{
                      objectPosition: selectedGallery.position,
                    }}
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-col justify-center p-8 md:p-12">
                  <p className="text-xs font-semibold tracking-[3px] text-mustard-deep">
                    {selectedGallery.category}
                  </p>

                  <h2 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">
                    {selectedGallery.title}
                  </h2>

                  <div className="my-7 h-px w-16 bg-mustard-deep" />

                  <p className="text-sm leading-8 text-muted-ink">
                    {selectedGallery.description}
                  </p>

                  <Link
                    href="/contact"
                    onClick={closePopup}
                    className="mt-9 inline-flex w-fit items-center gap-3 bg-mustard px-7 py-4 text-sm font-semibold transition-colors hover:bg-mustard-deep"
                  >
                    Get in Touch
                    <ArrowUpRight size={17} />
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
