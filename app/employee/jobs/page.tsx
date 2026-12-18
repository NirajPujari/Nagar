
"use client";

import { useState } from "react";
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Clock3,
  Package,
  Ruler,
  Scissors,
  UserRound,
} from "lucide-react";

type JobStatus = "Pending" | "In progress" | "Completed";

type Job = {
  id: string;
  customer: string;
  garment: string;
  due: string;
  status: JobStatus;
  overdue?: boolean;
  notes: string;
  material: string;
  materialOwner: string;
  materialQuantity: string;
  measurements: { label: string; value: string }[];
};

const initialJobs: Job[] = [
  {
    id: "J-1042",
    customer: "Meera Iyer",
    garment: "Designer blouse",
    due: "25 Oct 2026",
    status: "Pending",
    notes: "Designer blouse with a traditional neckline.",
    material: "Meera silk · CF-07",
    materialOwner: "Customer-owned material",
    materialQuantity: "6 metres received · 1.5 metres planned",
    measurements: [
      { label: "Bust", value: "36 inches" },
      { label: "Waist", value: "30 inches" },
      { label: "Shoulder", value: "14 inches" },
      { label: "Blouse length", value: "15 inches" },
      { label: "Sleeve", value: "11 inches" },
      { label: "Armhole", value: "16 inches" },
      { label: "Front neck", value: "6 inches" },
      { label: "Back neck", value: "8 inches" },
    ],
  },
  {
    id: "J-1041",
    customer: "Ananya Rao",
    garment: "Cotton suit",
    due: "23 Oct 2026",
    status: "In progress",
    notes: "Cotton suit stitching and finishing.",
    material: "Cotton lining · FB-01",
    materialOwner: "Nagar shop-owned material",
    materialQuantity: "3 metres issued · 0 metres recorded as consumed",
    measurements: [
      { label: "Bust", value: "36 inches" },
      { label: "Waist", value: "30 inches" },
      { label: "Shoulder", value: "14 inches" },
      { label: "Sleeve", value: "11 inches" },
    ],
  },
  {
    id: "J-1040",
    customer: "Kavya Shah",
    garment: "Blouse alteration",
    due: "21 Oct 2026",
    status: "Pending",
    overdue: true,
    notes: "Sleeve length adjustment. Customer garment is held in custody.",
    material: "No shop fabric required",
    materialOwner: "Customer-owned garment",
    materialQuantity: "No shop material issued",
    measurements: [
      { label: "Sleeve adjustment", value: "As discussed with customer" },
      { label: "Other measurements", value: "Refer to original job record" },
    ],
  },
  {
    id: "J-1039",
    customer: "Riya Nair",
    garment: "Designer blouse",
    due: "22 Oct 2026",
    status: "Completed",
    notes: "Work completed. Ready for customer collection.",
    material: "No material movement recorded here",
    materialOwner: "See original job record",
    materialQuantity: "No additional issue recorded",
    measurements: [
      { label: "Measurements", value: "Refer to original job record" },
    ],
  },
];

const filters = ["All", "Pending", "In progress", "Completed"] as const;

type Filter = (typeof filters)[number];

export default function EmployeeJobsPage() {
  const [jobs, setJobs] = useState(initialJobs);
  const [filter, setFilter] = useState<Filter>("All");
  const [selectedId, setSelectedId] = useState("J-1042");
  const [message, setMessage] = useState("");

  const selectedJob = jobs.find((job) => job.id === selectedId);

  const filteredJobs = jobs.filter(
    (job) => filter === "All" || job.status === filter,
  );

  function updateStatus(jobId: string, newStatus: JobStatus) {
    setJobs((currentJobs) =>
      currentJobs.map((job) =>
        job.id === jobId
          ? { ...job, status: newStatus, overdue: false }
          : job,
      ),
    );

    setMessage(`${jobId} updated to ${newStatus}.`);
  }

  function getCount(status: Filter) {
    if (status === "All") return jobs.length;
    return jobs.filter((job) => job.status === status).length;
  }

  return (
    <div className="space-y-7">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[2px] text-[#A18432]">
          Employee workspace
        </p>
        <h1 className="mt-2 font-serif text-4xl md:text-5xl">
          My Tailoring Jobs
        </h1>
        <p className="mt-2 text-sm text-[#777064]">
          View your assigned jobs, customer details and work progress.
        </p>
      </div>

      {message && (
        <div
          role="status"
          className="flex items-center justify-between rounded-lg border border-[#D8E4D2] bg-[#F0F5EC] px-4 py-3 text-sm text-[#42613B]"
        >
          <span className="flex items-center gap-2">
            <CheckCircle2 size={17} />
            {message}
          </span>
          <button
            onClick={() => setMessage("")}
            className="text-xs underline"
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="rounded-xl border border-[#E5D8B5] bg-[#F7F0DC] p-4">
        <p className="text-sm font-semibold text-[#5D4B1E]">
          Sample job records
        </p>
        <p className="mt-1 text-xs leading-relaxed text-[#786A49]">
          These are illustrative records from 22 October 2026, not live
          customer or business data.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          {
            label: "Pending",
            count: getCount("Pending"),
            icon: Clock3,
          },
          {
            label: "In progress",
            count: getCount("In progress"),
            icon: Scissors,
          },
          {
            label: "Completed",
            count: getCount("Completed"),
            icon: CheckCircle2,
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-xl border border-[#DED8C9] bg-[#FAF8F2] p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-[#777064]">{item.label}</p>
                <Icon size={19} className="text-[#A18432]" />
              </div>
              <p className="mt-3 text-3xl font-semibold">{item.count}</p>
            </div>
          );
        })}
      </div>

      <div className="grid items-start gap-5 xl:grid-cols-[0.9fr_1.1fr]">
        <section className="overflow-hidden rounded-xl border border-[#DED8C9] bg-[#FAF8F2]">
          <div className="border-b border-[#DED8C9] p-5">
            <h2 className="font-semibold">Assigned jobs</h2>
            <p className="mt-1 text-xs text-[#777064]">
              Select a job to view its details.
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {filters.map((item) => (
                <button
                  key={item}
                  onClick={() => setFilter(item)}
                  className={`rounded-full px-3 py-2 text-xs font-medium transition-colors ${
                    filter === item
                      ? "bg-[#E8B923] text-[#171717]"
                      : "border border-[#DED8C9] text-[#777064] hover:bg-[#F0EBDD]"
                  }`}
                >
                  {item} ({getCount(item)})
                </button>
              ))}
            </div>
          </div>

          <div className="divide-y divide-[#E8E2D6]">
            {filteredJobs.map((job) => (
              <button
                key={job.id}
                onClick={() => {
                  setSelectedId(job.id);
                  setMessage("");
                }}
                className={`w-full p-5 text-left transition-colors hover:bg-[#F5F0E4] ${
                  selectedId === job.id ? "bg-[#F3ECD9]" : ""
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[#A18432]">
                      {job.id}
                    </p>
                    <h3 className="mt-1 font-medium">{job.customer}</h3>
                    <p className="mt-1 text-sm text-[#777064]">
                      {job.garment}
                    </p>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-2.5 py-1.5 text-[11px] font-medium ${
                      job.overdue
                        ? "bg-red-50 text-red-700"
                        : job.status === "Completed"
                          ? "bg-green-50 text-green-700"
                          : job.status === "In progress"
                            ? "bg-blue-50 text-blue-700"
                            : "bg-[#F0EBDD] text-[#786126]"
                    }`}
                  >
                    {job.overdue ? "Overdue" : job.status}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-2 text-xs text-[#777064]">
                  <CalendarDays size={14} />
                  Due {job.due}
                </div>
              </button>
            ))}

            {filteredJobs.length === 0 && (
              <p className="p-6 text-sm text-[#777064]">
                No jobs found in this category.
              </p>
            )}
          </div>
        </section>

        {selectedJob ? (
          <section className="space-y-5 rounded-xl border border-[#DED8C9] bg-[#FAF8F2] p-5 md:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[1.5px] text-[#A18432]">
                  Job details · {selectedJob.id}
                </p>
                <h2 className="mt-2 font-serif text-3xl">
                  {selectedJob.customer}
                </h2>
                <p className="mt-1 text-sm text-[#777064]">
                  {selectedJob.garment}
                </p>
              </div>

              <span className="w-fit rounded-full bg-[#F0EBDD] px-3 py-1.5 text-xs font-medium text-[#786126]">
                {selectedJob.overdue ? "Overdue" : selectedJob.status}
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg bg-[#F5F2E9] p-4">
                <div className="flex items-center gap-2 text-xs text-[#777064]">
                  <CalendarDays size={15} />
                  Due date
                </div>
                <p className="mt-2 text-sm font-medium">
                  {selectedJob.due}
                </p>
              </div>

              <div className="rounded-lg bg-[#F5F2E9] p-4">
                <div className="flex items-center gap-2 text-xs text-[#777064]">
                  <UserRound size={15} />
                  Assigned tailor
                </div>
                <p className="mt-2 text-sm font-medium">Farah Khan</p>
              </div>
            </div>

            <div>
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <Scissors size={17} className="text-[#A18432]" />
                Work instructions
              </h3>
              <p className="mt-2 rounded-lg bg-[#F5F2E9] p-4 text-sm leading-relaxed text-[#615D54]">
                {selectedJob.notes}
              </p>
            </div>

            <div>
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <Package size={17} className="text-[#A18432]" />
                Material information
              </h3>

              <div className="mt-3 rounded-lg border border-[#DED8C9] p-4">
                <p className="text-sm font-medium">
                  {selectedJob.material}
                </p>
                <p className="mt-1 text-xs text-[#777064]">
                  {selectedJob.materialOwner}
                </p>
                <p className="mt-3 text-sm text-[#615D54]">
                  {selectedJob.materialQuantity}
                </p>

                <p className="mt-3 border-t border-[#E8E2D6] pt-3 text-xs leading-relaxed text-[#777064]">
                  Material consumption updates job usage only when material
                  has already been issued. It must not deduct shop stock a
                  second time. Customer-owned material is tracked separately.
                </p>
              </div>
            </div>

            <div>
              <h3 className="flex items-center gap-2 text-sm font-semibold">
                <Ruler size={17} className="text-[#A18432]" />
                Measurements
              </h3>

              <div className="mt-3 grid grid-cols-2 gap-2">
                {selectedJob.measurements.map((measurement) => (
                  <div
                    key={measurement.label}
                    className="rounded-lg bg-[#F5F2E9] p-3"
                  >
                    <p className="text-xs text-[#777064]">
                      {measurement.label}
                    </p>
                    <p className="mt-1 text-sm font-medium">
                      {measurement.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-[#DED8C9] pt-5">
              <h3 className="text-sm font-semibold">Update job progress</h3>
              <p className="mt-1 text-xs text-[#777064]">
                Change the status when the work reaches the next stage.
              </p>

              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                <button
                  disabled={selectedJob.status === "In progress"}
                  onClick={() => updateStatus(selectedJob.id, "In progress")}
                  className="rounded-lg border border-[#DED8C9] px-4 py-3 text-sm font-medium transition-colors hover:bg-[#F0EBDD] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Mark in progress
                </button>

                <button
                  disabled={selectedJob.status === "Completed"}
                  onClick={() => updateStatus(selectedJob.id, "Completed")}
                  className="rounded-lg bg-[#E8B923] px-4 py-3 text-sm font-semibold transition-colors hover:bg-[#D9AA17] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Mark completed
                </button>
              </div>

              <p className="mt-3 flex items-start gap-2 text-xs leading-relaxed text-[#777064]">
                <AlertCircle size={15} className="mt-0.5 shrink-0" />
                Completed means ready for customer collection. Delivery
                confirmation should be recorded separately by authorised
                store staff.
              </p>
            </div>
          </section>
        ) : (
          <div className="rounded-xl border border-[#DED8C9] bg-[#FAF8F2] p-8 text-center text-sm text-[#777064]">
            Select a job to see its details.
          </div>
        )}
      </div>
    </div>
  );
}
