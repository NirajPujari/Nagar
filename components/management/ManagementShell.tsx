"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Bell,
  LayoutDashboard,
  LogOut,
  Package,
  Scissors,
  Search,
  Users,
  Wallet,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useManagement } from "./ManagementContext";

const ADMIN_NAV = [
  { label: "Overview", href: "/management", icon: LayoutDashboard },
  { label: "Inventory", href: "/management/inventory", icon: Package },
  { label: "Tailoring", href: "/management/tailoring", icon: Scissors },
  { label: "Team & work", href: "/management/team", icon: Users },
  {
    label: "Transactions & reports",
    href: "/management/transactions",
    icon: Wallet,
  },
];

const EMPLOYEE_NAV = [
  { label: "Overview", href: "/management?role=employee", icon: LayoutDashboard },
  { label: "Inventory", href: "/management/inventory?role=employee", icon: Package },
  { label: "Tailoring", href: "/management/tailoring?role=employee", icon: Scissors },
];

export function ManagementShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { role, searchQuery, setSearchQuery } = useManagement();

  const isAdmin = role === "admin";
  const navigation = isAdmin ? ADMIN_NAV : EMPLOYEE_NAV;

  return (
    <div className="min-h-screen bg-paper text-ink md:flex">
      {/* Sidebar */}
      <aside className="flex w-full flex-col justify-between border-b border-[#DED8C9] bg-paper md:sticky md:top-0 md:h-screen md:w-[236px] md:shrink-0 md:border-r md:border-b-0">
        <div>
          <div className="border-b border-[#DED8C9] px-5 py-6">
            <Link
              href={isAdmin ? "/management?role=admin" : "/management?role=employee"}
              className="block"
            >
              <span className="font-serif text-[42px] font-normal leading-none tracking-[1px] text-ink">
                Nagar
              </span>
              <p className="mt-2 font-sans text-[11px] font-normal uppercase tracking-[1.8px] text-muted-ink">
                {isAdmin ? "Boutique Management" : "Employee Workspace"}
              </p>
            </Link>
          </div>

          <nav
            aria-label="Workspace navigation"
            className="flex gap-1.5 overflow-x-auto p-3.5 md:flex-col md:overflow-visible"
          >
            {navigation.map((item) => {
              const Icon = item.icon;
              const baseHref = item.href.split("?")[0];
              const isActive = pathname === baseHref;

              return (
                <Link
                  key={item.label}
                  href={item.href}
                  className={cn(
                    "flex shrink-0 items-center gap-3 rounded-[4px] px-3 py-2.5 font-sans text-[13px] transition-colors",
                    isActive
                      ? "bg-mustard-tint font-semibold text-ink"
                      : "font-normal text-ink/80 hover:bg-mustard-tint/50 hover:text-ink",
                  )}
                >
                  <Icon className="size-4 shrink-0" strokeWidth={1.7} aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="hidden flex-col gap-3 border-t border-ink/20 p-5 md:flex">
          <div className="text-xs leading-relaxed text-ink">
            <p className="font-semibold">
              {isAdmin ? "Aarav Shah" : "Farah Khan"}
            </p>
            <p className="text-muted-ink">
              {isAdmin ? "Admin / Owner" : "Tailor · Employee"}
            </p>
          </div>

          <div className="flex flex-col gap-2 border-t border-ink/15 pt-3">
            <Link
              href="/login"
              className="inline-flex items-center justify-between font-sans text-xs text-muted-ink transition-colors hover:text-ink"
            >
              <span>Sign out</span>
              <LogOut className="size-3.5" aria-hidden="true" />
            </Link>

            <Link
              href="/"
              className="inline-flex items-center justify-between font-sans text-xs text-ink transition-colors hover:text-mustard-deep"
            >
              <span>Back to public website</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </aside>

      {/* App Workspace */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Topbar */}
        <header className="flex min-h-[76px] flex-col gap-3 border-b border-[#DED8C9] bg-paper px-5 py-4 sm:flex-row sm:items-center sm:justify-between md:px-8">
          <div className="relative flex-1 max-w-md">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-ink"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                isAdmin
                  ? "Search stock, jobs or paper bills…"
                  : "Search your assigned jobs or stock…"
              }
              aria-label="Search workspace"
              className="w-full rounded-[4px] border border-ink/20 bg-white/70 py-2 pr-9 pl-9 font-sans text-[13px] text-ink placeholder:text-muted-ink focus:border-ink focus:bg-white focus:outline-none"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 text-muted-ink hover:text-ink"
              >
                <X className="size-3.5" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <div className="flex items-center gap-2 rounded-[4px] border border-ink/20 bg-mustard-tint/40 px-3 py-1.5">
              <span className="font-sans text-xs font-semibold text-ink">
                {isAdmin ? "AS · Owner" : "FK · Tailor"}
              </span>
            </div>

            <div className="relative flex items-center justify-center p-1 text-ink">
              <Bell className="size-5" strokeWidth={1.7} aria-hidden="true" />
              <span
                aria-hidden="true"
                className="absolute top-0.5 right-0.5 size-2 rounded-full bg-mustard"
              />
            </div>

            <Link
              href="/"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-[4px] bg-mustard px-3.5 py-2 font-sans text-xs font-semibold text-ink transition-colors hover:bg-mustard/90"
            >
              <span>Visit website</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
        </header>

        {/* Illustrative Data Notice */}
        <div className="border-b border-[#E5D8B5] bg-mustard-tint px-5 py-2.5 md:px-8">
          <p className="font-sans text-xs font-semibold leading-[1.55] text-ink">
            Illustrative data &middot; 22 Oct 2026 &middot; Not live business
            records
          </p>
        </div>

        <main className="flex-1 p-5 md:p-8">{children}</main>
      </div>
    </div>
  );
}
