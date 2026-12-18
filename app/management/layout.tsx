
import Link from "next/link";
import {
  ArrowUpRight,
  ClipboardList,
  LayoutDashboard,
  Package,
  Scissors,
  Users,
  Wallet,
} from "lucide-react";

const navigation = [
  { label: "Overview", href: "/management", icon: LayoutDashboard },
  { label: "Inventory", href: "/management/inventory", icon: Package },
  { label: "Tailoring", href: "/management/tailoring", icon: Scissors },
  { label: "Team & Work", href: "/management/team", icon: Users },
  {
    label: "Transactions & Reports",
    href: "/management/transactions",
    icon: Wallet,
  },
];

export default function ManagementLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F5F2E9] text-[#171717] md:flex">
      <aside className="w-full border-b border-[#DED8C9] bg-[#FAF8F2] md:sticky md:top-0 md:h-screen md:w-[260px] md:shrink-0 md:border-b-0 md:border-r">
        <div className="border-b border-[#DED8C9] px-6 py-6">
          <Link href="/management" className="block">
            <h1 className="font-serif text-4xl leading-none">Nagar</h1>
            <p className="mt-2 text-[10px] font-semibold uppercase tracking-[2px] text-[#777064]">
              Boutique Management
            </p>
          </Link>
        </div>

        <nav className="flex gap-2 overflow-x-auto p-4 md:flex-col md:overflow-visible">
          <p className="hidden px-3 pb-2 text-[10px] font-semibold uppercase tracking-[1.5px] text-[#8A8376] md:block">
            Workspace
          </p>

          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex shrink-0 items-center gap-3 rounded-lg px-3 py-3 text-sm text-[#555047] transition-colors hover:bg-[#F0E8D4] hover:text-[#171717]"
              >
                <Icon size={18} strokeWidth={1.7} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="hidden border-t border-[#DED8C9] p-5 md:absolute md:bottom-0 md:left-0 md:block md:w-full">
          <Link
            href="/"
            className="flex items-center justify-between text-sm text-[#615D54] transition-colors hover:text-[#171717]"
          >
            Back to public website
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="flex flex-col gap-3 border-b border-[#DED8C9] bg-[#FAF8F2] px-5 py-4 sm:flex-row sm:items-center sm:justify-between md:px-8">
          <div>
            <p className="text-xs text-[#777064]">Nagar / Management</p>
            <p className="mt-1 text-sm font-medium">Store workspace</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-lg border border-[#DED8C9] px-4 py-2 text-sm">
              Aarav Shah
              <span className="ml-2 text-xs text-[#8A8376]">Admin / Owner</span>
            </div>

            <Link
              href="/"
              className="rounded-lg bg-[#E8B923] px-4 py-2 text-sm font-medium transition-colors hover:bg-[#D9AA17]"
            >
              Visit website
            </Link>
          </div>
        </header>

        <main className="p-5 md:p-8">{children}</main>
      </div>
    </div>
  );
}
