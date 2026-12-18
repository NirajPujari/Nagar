
import Link from "next/link";
import {
  ArrowRight,
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Scissors,
} from "lucide-react";

const jobs = [
  {
    id: "J-1042",
    customer: "Meera Iyer",
    work: "Designer blouse",
    due: "25 Oct 2026",
    status: "Pending",
    statusStyle: "bg-[#F0EBDD] text-[#786126]",
  },
  {
    id: "J-1041",
    customer: "Ananya Rao",
    work: "Cotton suit",
    due: "23 Oct 2026",
    status: "In progress",
    statusStyle: "bg-blue-50 text-blue-700",
  },
  {
    id: "J-1040",
    customer: "Kavya Shah",
    work: "Blouse alteration",
    due: "21 Oct 2026",
    status: "Overdue",
    statusStyle: "bg-red-50 text-red-700",
  },
];

export default function EmployeeOverviewPage() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[2px] text-[#A18432]">
            Employee workspace
          </p>
          <h1 className="mt-2 font-serif text-4xl md:text-5xl">
            My Overview
          </h1>
          <p className="mt-2 text-sm text-[#777064]">
            Your assigned work, upcoming fittings and daily responsibilities.
          </p>
        </div>

        <Link
          href="/employee/jobs"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#E8B923] px-4 py-3 text-sm font-medium transition-colors hover:bg-[#D9AA17]"
        >
          View my jobs
          <ArrowRight size={16} />
        </Link>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-[#E5D8B5] bg-[#F7F0DC] p-4">
        <AlertCircle size={19} className="mt-0.5 shrink-0 text-[#94721B]" />
        <div>
          <p className="text-sm font-semibold text-[#5D4B1E]">
            Illustrative sample data
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#786A49]">
            This demonstration uses the sample records dated 22 October 2026
            from the Nagar management plan. These are not live business records.
          </p>
        </div>
      </div>

      <section>
        <h2 className="mb-4 text-lg font-semibold">My workload</h2>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-xl border border-[#DED8C9] bg-[#FAF8F2] p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#777064]">Open jobs</p>
              <Scissors size={19} className="text-[#A18432]" />
            </div>
            <p className="mt-4 text-3xl font-semibold">3</p>
            <p className="mt-1 text-xs text-[#8A8376]">Assigned to you</p>
          </div>

          <div className="rounded-xl border border-[#DED8C9] bg-[#FAF8F2] p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#777064]">In progress</p>
              <Clock3 size={19} className="text-blue-700" />
            </div>
            <p className="mt-4 text-3xl font-semibold">1</p>
            <p className="mt-1 text-xs text-[#8A8376]">Currently being worked on</p>
          </div>

          <div className="rounded-xl border border-[#DED8C9] bg-[#FAF8F2] p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#777064]">Ready for collection</p>
              <CheckCircle2 size={19} className="text-green-700" />
            </div>
            <p className="mt-4 text-3xl font-semibold">1</p>
            <p className="mt-1 text-xs text-[#8A8376]">Awaiting customer pickup</p>
          </div>

          <div className="rounded-xl border border-[#E7CACA] bg-[#FAF8F2] p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-[#777064]">Overdue</p>
              <AlertCircle size={19} className="text-red-700" />
            </div>
            <p className="mt-4 text-3xl font-semibold text-red-700">1</p>
            <p className="mt-1 text-xs text-[#8A8376]">Needs attention</p>
          </div>
        </div>
      </section>

      <section className="rounded-xl border border-[#DED8C9] bg-[#FAF8F2]">
        <div className="flex flex-col gap-2 border-b border-[#DED8C9] p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold">My assigned jobs</h2>
            <p className="mt-1 text-sm text-[#777064]">
              Tailoring work currently assigned to Farah Khan.
            </p>
          </div>

          <Link
            href="/employee/jobs"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#8A6B16] hover:text-[#171717]"
          >
            View all jobs <ArrowRight size={15} />
          </Link>
        </div>

        <div className="divide-y divide-[#E8E2D6]">
          {jobs.map((job) => (
            <div
              key={job.id}
              className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="text-xs font-semibold text-[#A18432]">
                  {job.id}
                </p>
                <h3 className="mt-1 font-medium">{job.customer}</h3>
                <p className="mt-1 text-sm text-[#777064]">{job.work}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-1.5 text-xs text-[#777064]">
                  <CalendarDays size={14} />
                  Due {job.due}
                </div>

                <span
                  className={`rounded-full px-3 py-1.5 text-xs font-medium ${job.statusStyle}`}
                >
                  {job.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-[#E7CACA] bg-[#FAF8F2] p-5">
          <div className="flex items-center gap-2">
            <AlertCircle size={19} className="text-red-700" />
            <h2 className="font-semibold">Needs your attention</h2>
          </div>
          <p className="mt-3 text-sm font-medium">J-1040 · Kavya Shah</p>
          <p className="mt-1 text-sm text-[#777064]">
            Blouse alteration is overdue in the sample records. Review the job
            and update its progress.
          </p>
          <Link
            href="/employee/jobs"
            className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#8A6B16] hover:text-[#171717]"
          >
            Review tailoring jobs <ArrowRight size={15} />
          </Link>
        </div>

        <div className="rounded-xl border border-[#DED8C9] bg-[#FAF8F2] p-5">
          <div className="flex items-center gap-2">
            <CalendarDays size={19} className="text-[#A18432]" />
            <h2 className="font-semibold">Ready for handoff</h2>
          </div>
          <p className="mt-3 text-sm font-medium">J-1039 · Riya Nair</p>
          <p className="mt-1 text-sm text-[#777064]">
            Designer blouse is completed and awaiting collection.
          </p>
          <Link
            href="/employee/jobs"
            className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[#8A6B16] hover:text-[#171717]"
          >
            View ready job <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}
