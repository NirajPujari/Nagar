
import Link from "next/link";
import { Clock, MapPin, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

export type FooterNavItem = {
  label: string;
  href: string;
};

export type StoreInfo = {
  addressLine1: string;
  addressLine2: string;
  phone: string;
  hours: string;
};

export type FooterProps = {
  navItems?: FooterNavItem[];
  storeInfo?: StoreInfo;
  className?: string;
};

const DEFAULT_NAV_ITEMS: FooterNavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services & gallery", href: "/services" },
  { label: "Contact", href: "/contact" },
  { label: "Visit our store", href: "/contact#find-nagar" },
  { label: "Staff Login", href: "/login" },
];

const DEFAULT_STORE_INFO: StoreInfo = {
  addressLine1: "14 Heritage Lane, Johari Bazaar",
  addressLine2: "Jaipur, Rajasthan - 302003",
  phone: "+91 98765 43210",
  hours: "Mon - Sat, 10:00 AM - 7:00 PM",
};

export function Footer({
  navItems = DEFAULT_NAV_ITEMS,
  storeInfo = DEFAULT_STORE_INFO,
  className,
}: FooterProps) {
  return (
    <footer
      className={cn(
        "w-full bg-ink text-paper px-6 pt-14 pb-6 md:px-12 lg:px-20",
        className,
      )}
    >
      <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
        {/* Brand column */}
        <div className="flex flex-col items-start gap-4 md:col-span-5">
          <Link
            href="/"
            className="flex flex-col items-start text-paper space-y-2 transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper"
          >
            <span className="font-serif text-[52px] font-normal leading-none tracking-[1px]">
              Nagar
            </span>
            <span className="mt-1 font-sans text-[10px] font-normal uppercase leading-none tracking-[2.5px] text-paper/75">
              SAREES &amp; STITCHES
            </span>
          </Link>

          <div className="max-w-xs font-sans text-sm leading-[1.6] text-paper/80">
            <p>Beautiful sarees. Thoughtful tailoring.</p>
            <p>A little time, just for you.</p>
          </div>
        </div>

        {/* Explore column */}
        <div className="flex flex-col md:col-span-3">
          <h2 className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-paper/60">
            Explore
          </h2>

          <nav
            aria-label="Footer"
            className="flex flex-col items-start gap-2.5"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="font-sans text-sm leading-relaxed text-paper/90 transition-colors hover:text-mustard focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Find us column */}
        <div className="flex flex-col md:col-span-4">
          <h2 className="mb-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-paper/60">
            Find us
          </h2>

          <address className="flex flex-col gap-3 font-sans text-sm not-italic leading-relaxed text-paper/90">
            <div className="flex items-start gap-2.5">
              <MapPin
                className="mt-0.5 size-4 shrink-0 text-mustard"
                aria-hidden="true"
              />
              <div>
                <p>{storeInfo.addressLine1}</p>
                <p className="text-paper/75">{storeInfo.addressLine2}</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Phone
                className="size-4 shrink-0 text-mustard"
                aria-hidden="true"
              />
              <span>{storeInfo.phone}</span>
            </div>

            <div className="flex items-center gap-2.5">
              <Clock
                className="size-4 shrink-0 text-mustard"
                aria-hidden="true"
              />
              <span>{storeInfo.hours}</span>
            </div>
          </address>
        </div>
      </div>

      {/* Legal bar */}
      <div className="mt-10 flex flex-col gap-2 border-t border-paper/20 pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-sans text-xs leading-normal text-paper/70">
          &copy; Nagar &middot; In-store retail &amp; tailoring. No online
          purchases.
        </p>

        <Link
          href="/contact#find-nagar"
          className="font-sans text-xs font-medium text-mustard transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-paper"
        >
          Plan a store visit &rarr;
        </Link>
      </div>
    </footer>
  );
}
