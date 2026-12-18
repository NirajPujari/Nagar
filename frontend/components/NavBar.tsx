"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NagarButton } from "./NagarButton";
import { cn } from "cn";

export type NavItem = {
  label: string;
  href: string;
};

export type NavBarProps = {
  navItems?: NavItem[];
  ctaLabel?: string;
  ctaHref?: string;
  activePath?: string;
  className?: string;
};

const DEFAULT_NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services & gallery", href: "/services" },
  { label: "Contact", href: "/contact" },
];

export function NavBar({
  navItems = DEFAULT_NAV_ITEMS,
  ctaLabel = "Visit Our Store",
  ctaHref = "/contact",
  activePath,
  className,
}: NavBarProps) {
  const pathname = usePathname();
  const currentPath = activePath ?? pathname;

  return (
    <header className={`w-full bg-paper ${className ?? ""}`.trim()}>
      <div className="flex h-24 w-full items-center justify-between border-b border-ink px-6 md:px-12 lg:px-20">
        <Link
          href="/"
          className="flex shrink-0 flex-col items-start whitespace-nowrap text-ink space-y-2"
        >
          <span className="font-serif text-[40px] font-normal leading-none tracking-[1px]">
            Nagar
          </span>
          <span className="font-sans text-[8px] font-normal uppercase leading-none tracking-[2.5px]">
            SAREES &amp; STITCHES
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-24 whitespace-nowrap font-sans text-sm leading-none text-ink md:flex"
        >
          {navItems.map((item) => {
            const isActive = currentPath === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "text-xl",
                  isActive
                    ? "font-semibold"
                    : "font-normal transition-opacity hover:opacity-60",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-4">
          <NagarButton href={ctaHref} label={ctaLabel} />
        </div>
      </div>
    </header>
  );
}
