
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Clock,
} from "lucide-react";

export default function ContactPage() {
  return (
    <main className="bg-paper text-ink">
      {/* HERO */}
      <section className="px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2">
          <div>
            <p className="mb-5 text-xs uppercase tracking-[0.3em] text-mustard-deep">
              Get in touch
            </p>

            <h1 className="max-w-xl text-5xl font-light leading-tight md:text-7xl">
              Let's Create Something
              <span className="italic"> Beautiful.</span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-8 text-muted-ink">
              Whether you have a question, need assistance, or want to explore
              our collection, we'd love to hear from you.
            </p>

            <a
              href="#contact-details"
              className="mt-9 inline-flex items-center gap-3 border-b border-ink pb-2 text-sm"
            >
              Get in touch <ArrowRight size={16} />
            </a>
          </div>

          <div className="relative h-[380px] overflow-hidden bg-mustard-tint md:h-[520px]">
            <Image
              src="/images/brand-story-craft.png"
              alt="Nagar craftsmanship"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* CONTACT DETAILS */}
      <section
        id="contact-details"
        className="border-t border-ink/10 px-6 py-20 md:px-12 md:py-28"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-14">
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-mustard-deep">
              We'd love to hear from you
            </p>
            <h2 className="text-4xl font-light md:text-5xl">
              Start a Conversation.
            </h2>
          </div>

          <div className="grid gap-12 md:grid-cols-2">
            <div className="space-y-10">
              <div className="flex gap-5">
                <Mail className="mt-1 shrink-0 text-mustard-deep" />
                <div>
                  <h3 className="mb-2 text-lg">Email</h3>
                  <p className="text-sm text-muted-ink">
                    For enquiries and assistance
                  </p>
                  <p className="mt-2 text-sm">
                   dishachaudhari2306@gmail.com
                  </p>
                </div>
              </div>

              <div className="flex gap-5">
                <Phone className="mt-1 shrink-0 text-mustard-deep" />
                <div>
                  <h3 className="mb-2 text-lg">Phone</h3>
                  <p className="text-sm text-muted-ink">
                    Speak directly with our team
                  </p>
                  <p className="mt-2 text-sm">
                    8421554899
                  </p>
                </div>
              </div>

              <div className="flex gap-5">
                <MapPin className="mt-1 shrink-0 text-mustard-deep" />
                <div>
                  <h3 className="mb-2 text-lg">Visit Us</h3>
                  <p className="text-sm text-muted-ink">
                    We'd be happy to welcome you.
                  </p>
                  <p className="mt-2 text-sm">
                    23/6 Savind Nagar, Knahdiya Road, Indore, Madhya Pradesh, India - 452018 
                  </p>
                </div>
              </div>

              <div className="flex gap-5">
                <Clock className="mt-1 shrink-0 text-mustard-deep" />
                <div>
                  <h3 className="mb-2 text-lg">Working Hours</h3>
                  <p className="text-sm text-muted-ink">
                    Mondat to Saturday, 10:00 AM to 6:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* ENQUIRY FORM */}
            <div className="bg-[#F1EDE2] p-7 md:p-10">
              <h3 className="text-2xl font-light">Send Us an Enquiry</h3>
              <p className="mt-3 text-sm leading-7 text-muted-ink">
                Tell us a little about what you're looking for. Our team will
                get back to you.
              </p>

              <form
                action="mailto:YOUR_EMAIL@example.com"
                method="post"
                encType="text/plain"
                className="mt-8 space-y-6"
              >
                <div>
                  <label className="mb-2 block text-xs uppercase tracking-widest">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="Name"
                    required
                    placeholder="Enter your name"
                    className="w-full border-b border-ink/30 bg-transparent py-3 text-sm outline-none focus:border-ink"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs uppercase tracking-widest">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="Email"
                    required
                    placeholder="Enter your email"
                    className="w-full border-b border-ink/30 bg-transparent py-3 text-sm outline-none focus:border-ink"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs uppercase tracking-widest">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="Phone"
                    placeholder="Enter your phone number"
                    className="w-full border-b border-ink/30 bg-transparent py-3 text-sm outline-none focus:border-ink"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-xs uppercase tracking-widest">
                    Your Message
                  </label>
                  <textarea
                    name="Message"
                    required
                    rows={4}
                    placeholder="Tell us how we can help..."
                    className="w-full resize-none border-b border-ink/30 bg-transparent py-3 text-sm outline-none focus:border-ink"
                  />
                </div>

                <button
                  type="submit"
                  className="group flex w-full items-center justify-between bg-ink px-6 py-4 text-sm text-white transition hover:bg-mustard hover:text-ink"
                >
                  Send Enquiry
                  <ArrowUpRight
                    size={18}
                    className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </button>
              </form>

              <p className="mt-4 text-xs leading-5 text-muted-ink">
                Email submission depends on the visitor's email application.
                We'll connect this to a proper enquiry system before launch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* VISIT SECTION */}
      <section className="bg-ink px-6 py-20 text-white md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl text-center">
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-mustard">
            Experience Nagar
          </p>

          <h2 className="mx-auto max-w-3xl text-4xl font-light leading-tight md:text-6xl">
            Some things are best experienced in person.
          </h2>

          <p className="mx-auto mt-7 max-w-xl text-sm leading-7 text-white/60">
            Discover the collection, explore the details, and experience the
            craftsmanship up close.
          </p>

          <Link
            href="/visit"
            className="mt-9 inline-flex items-center gap-3 border-b border-mustard pb-2 text-sm text-mustard"
          >
            Plan Your Visit <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}
