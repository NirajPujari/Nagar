
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Scissors } from "lucide-react";

const services = [
  {
    number: "01",
    title: "Sarees",
    description:
      "Discover beautiful sarees for everyday moments, celebrations and special occasions.",
  },
  {
    number: "02",
    title: "Designer Blouses",
    description:
      "Thoughtfully designed blouses with details and fits that complement your style.",
  },
  {
    number: "03",
    title: "Suits",
    description:
      "Beautifully coordinated suits, tailored with attention to comfort and detail.",
  },
  {
    number: "04",
    title: "Alterations",
    description:
      "Personalized adjustments to help your garments fit just the way you like.",
  },
  {
    number: "05",
    title: "Fall & Pico",
    description:
      "Neat finishing touches that make your saree ready for a beautiful drape.",
  },
  {
    number: "06",
    title: "Custom Tailoring",
    description:
      "Bring your ideas to life with garments tailored to your preferences.",
  },
];

const gallery = [
  {
    title: "The Art of Weaving",
    category: "FABRIC & DETAIL",
    image: "/images/hero-weave.png",
    position: "center",
  },
  {
    title: "Made for Celebrations",
    category: "COLLECTION",
    image: "/images/collection-celebration.png",
    position: "center",
  },
  {
    title: "Everyday Elegance",
    category: "COLLECTION",
    image: "/images/collection-everyday.png",
    position: "center",
  },
  {
    title: "The Finishing Touch",
    category: "CRAFTSMANSHIP",
    image: "/images/collection-finishing.png",
    position: "center",
  },
  {
    title: "A Story of Craft",
    category: "OUR STORY",
    image: "/images/brand-story-craft.png",
    position: "center",
  },
  {
    title: "Details That Matter",
    category: "FABRIC JOURNAL",
    image: "/images/fabric-journal-detail.png",
    position: "center",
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
              <div
                key={service.number}
                className="group flex min-h-[240px] flex-col justify-between border border-ink/30 bg-paper/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:bg-paper"
              >
                <div>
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

                <span className="mt-6 flex items-center gap-2 text-sm font-semibold">
                  Nagar Services
                  <ArrowUpRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </span>
              </div>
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
              <article key={item.title} className="group">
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
              </article>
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

    </div>
  );
}
