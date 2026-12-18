
import Link from "next/link";
import {
  ArrowLeft,
  BriefcaseBusiness,
  ClipboardCheck,
  LayoutDashboard,
  UserRound,
} from "lucide-react";

const employeeNavigation = [
  {
    label: "My Overview",
    href: "/employee",
    icon: LayoutDashboard,
  },
  {
    label: "My Tailoring Jobs",
    href: "/employee/jobs",
    icon: BriefcaseBusiness,
  },
  {
    label: "My Tasks",
    href: "/employee/tasks",
    icon: ClipboardCheck,
  },
  {
    label: "My Profile",
    href: "/employee/profile",
    icon: UserRound,
  },
];

export default function EmployeeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#F5F2E9] text-[#171717] md:flex">
      <aside className="w-full border-b border-[#DED8C9] bg-[#FAF8F2] md:sticky md:top-0 md:h-screen md:w-[250px] md:shrink-0 md:border-b-0 md:border-r">
        <div className="border-b border-[#DED8C9] px-6 py-6">
          <Link href="/employee" className="block">
            <h1 className="font-serif text-4xl leading-none">Nagar</h1>
            <p className="mt-2 text-[10px] font-semibold uppercase tracking-[2px] text-[#777064]">
              Employee Workspace
            </p>
          </Link>
        </div>

        <nav className="flex gap-2 overflow-x-auto p-4 md:flex-col md:overflow-visible">
          <p className="hidden px-3 pb-2 text-[10px] font-semibold uppercase tracking-[1.5px] text-[#8A8376] md:block">
            My Workspace
          </p>

          {employeeNavigation.map((item) => {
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
            className="flex items-center gap-2 text-sm text-[#615D54] transition-colors hover:text-[#171717]"
          >
            <ArrowLeft size={16} />
            Back to Nagar website
          </Link>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="flex flex-col gap-3 border-b border-[#DED8C9] bg-[#FAF8F2] px-5 py-4 sm:flex-row sm:items-center sm:justify-between md:px-8">
          <div>
            <p className="text-xs text-[#777064]">
              Nagar / Employee Workspace
            </p>
            <p className="mt-1 text-sm font-medium">My work at Nagar</p>
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="rounded-lg border border-[#DED8C9] px-4 py-2">
              <p className="text-sm font-medium">Farah Khan</p>
              <p className="text-xs text-[#8A8376]">Tailor · Employee</p>
            </div>

            <Link
              href="/staff-login"
              className="rounded-lg border border-[#DED8C9] px-4 py-2 text-sm transition-colors hover:bg-[#F0EBDD]"
            >
              Sign out
            </Link>
          </div>
        </header>

        <main className="p-5 md:p-8">{children}</main>
      </div>
    </div>
  );
}
