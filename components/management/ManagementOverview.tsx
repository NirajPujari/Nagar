"use client";

import Link from "next/link";
import { useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Plus,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { MouseGlowCard, FadeIn } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";
import { useManagement } from "./ManagementContext";

type TailoringStatus = "Pending" | "In progress" | "Pending · OVERDUE" | "Ready";

type TailoringJob = {
  ref: string;
  customer: string;
  garment: string;
  tailor: string;
  dueDate: string;
  status: TailoringStatus;
};

type InventoryMovement = {
  date: string;
  refItem: string;
  reason: string;
  qtyUnit: string;
  employee: string;
};

type TransactionRow = {
  date: string;
  type: string;
  ref: string;
  description: string;
  amount: string;
  recordedBy: string;
};

const INITIAL_JOBS: TailoringJob[] = [
  {
    ref: "J-1042",
    customer: "Meera Iyer",
    garment: "Designer blouse",
    tailor: "Farah Khan",
    dueDate: "25 Oct 2026 · in 3 days",
    status: "Pending",
  },
  {
    ref: "J-1041",
    customer: "Ananya Rao",
    garment: "Cotton suit",
    tailor: "Farah Khan",
    dueDate: "23 Oct 2026 · tomorrow",
    status: "In progress",
  },
  {
    ref: "J-1040",
    customer: "Kavya Shah",
    garment: "Blouse · alteration",
    tailor: "Farah Khan",
    dueDate: "21 Oct 2026 · 1 day overdue",
    status: "Pending · OVERDUE",
  },
];

const INVENTORY_MOVEMENTS: InventoryMovement[] = [
  {
    date: "22 Oct · 10:20",
    refItem: "MV-203 / SR-01",
    reason: "Supplier receipt",
    qtyUnit: "+6 pieces → 24",
    employee: "Ravi Patel",
  },
  {
    date: "22 Oct · 11:30",
    refItem: "MV-204 / BL-02",
    reason: "Retail sale · B-221",
    qtyUnit: "−1 piece → 2",
    employee: "Pooja Rao",
  },
  {
    date: "22 Oct · 12:15",
    refItem: "MV-205 / FB-01",
    reason: "Issued to J-1041",
    qtyUnit: "−3 metres → 32",
    employee: "Ravi Patel",
  },
];

const INITIAL_TRANSACTIONS: TransactionRow[] = [
  {
    date: "22 Oct 2026",
    type: "Retail sale",
    ref: "B-220",
    description: "Silk saree · paper bill",
    amount: "+₹4,800 · income",
    recordedBy: "Nisha Shah",
  },
  {
    date: "22 Oct 2026",
    type: "Retail sale",
    ref: "B-221",
    description: "Ivory blouse · paper bill",
    amount: "+₹2,200 · income",
    recordedBy: "Pooja Rao",
  },
  {
    date: "22 Oct 2026",
    type: "Tailoring income",
    ref: "B-222 / J-1038",
    description: "Alteration · fully settled",
    amount: "+₹1,500 · income",
    recordedBy: "Nisha Shah",
  },
  {
    date: "22 Oct 2026",
    type: "Customer advance",
    ref: "ADV-041 / J-1042",
    description: "Blouse deposit · unearned",
    amount: "+₹1,000 · advance",
    recordedBy: "Nisha Shah",
  },
  {
    date: "22 Oct 2026",
    type: "Business expense",
    ref: "EXP-081",
    description: "Notions and thread",
    amount: "−₹800 · expense",
    recordedBy: "Ravi Patel",
  },
  {
    date: "22 Oct 2026",
    type: "Business expense",
    ref: "EXP-082",
    description: "Local delivery service",
    amount: "−₹400 · expense",
    recordedBy: "Pooja Rao",
  },
];

const STATUS_STYLES: Record<TailoringStatus, string> = {
  Pending: "bg-mustard-tint text-ink border border-ink/20",
  "In progress": "bg-blue-50 text-blue-800 border border-blue-200",
  "Pending · OVERDUE": "bg-red-50 text-red-800 border border-red-200 font-semibold",
  Ready: "bg-emerald-50 text-emerald-800 border border-emerald-200",
};

const NEXT_STATUS: Record<TailoringStatus, TailoringStatus> = {
  Pending: "In progress",
  "In progress": "Ready",
  "Pending · OVERDUE": "In progress",
  Ready: "Pending",
};

export function ManagementOverview() {
  const { role, searchQuery } = useManagement();
  const isAdmin = role === "admin";

  const [jobs, setJobs] = useState<TailoringJob[]>(INITIAL_JOBS);
  const [transactions, setTransactions] =
    useState<TransactionRow[]>(INITIAL_TRANSACTIONS);
  const [isTxModalOpen, setIsTxModalOpen] = useState(false);

  const [txType, setTxType] = useState("Retail sale");
  const [txDescription, setTxDescription] = useState("");
  const [txAmount, setTxAmount] = useState("");

  const query = searchQuery.trim().toLowerCase();

  const filteredJobs = query
    ? jobs.filter((job) =>
        [job.ref, job.customer, job.garment, job.tailor, job.status]
          .join(" ")
          .toLowerCase()
          .includes(query),
      )
    : jobs;

  const filteredMovements = query
    ? INVENTORY_MOVEMENTS.filter((mv) =>
        [mv.refItem, mv.reason, mv.qtyUnit, mv.employee]
          .join(" ")
          .toLowerCase()
          .includes(query),
      )
    : INVENTORY_MOVEMENTS;

  const filteredTransactions = query
    ? transactions.filter((tx) =>
        [tx.type, tx.ref, tx.description, tx.amount, tx.recordedBy]
          .join(" ")
          .toLowerCase()
          .includes(query),
      )
    : transactions;

  const openJobsCount = jobs.filter((j) => j.status !== "Ready").length;
  const inProgressCount = jobs.filter((j) => j.status === "In progress").length;
  const overdueCount = jobs.filter(
    (j) => j.status === "Pending · OVERDUE",
  ).length;
  const readyCount = jobs.filter((j) => j.status === "Ready").length + 1; // + J-1039

  function cycleJobStatus(ref: string) {
    setJobs((prev) =>
      prev.map((job) =>
        job.ref === ref ? { ...job, status: NEXT_STATUS[job.status] } : job,
      ),
    );
  }

  function handleAddTransaction(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!txDescription.trim() || !txAmount.trim()) return;

    const isExpense = txType === "Business expense";
    const isAdvance = txType === "Customer advance";
    const prefix = isExpense ? "−" : "+";
    const tag = isExpense ? "expense" : isAdvance ? "advance" : "income";

    const newRow: TransactionRow = {
      date: "22 Oct 2026",
      type: txType,
      ref: isExpense
        ? `EXP-08${transactions.length + 1}`
        : isAdvance
          ? `ADV-04${transactions.length + 1}`
          : `B-22${transactions.length + 1}`,
      description: txDescription.trim(),
      amount: `${prefix}₹${txAmount.trim()} · ${tag}`,
      recordedBy: "Aarav Shah",
    };

    setTransactions((prev) => [newRow, ...prev]);
    setTxDescription("");
    setTxAmount("");
    setIsTxModalOpen(false);
  }

  const summaryCards = isAdmin
    ? [
        {
          label: "Stock quantity · shop-owned",
          value: "48 pieces",
          subtext: "+ 44 metres fabric · separate units",
        },
        {
          label: "Sales recorded today",
          value: "₹7,000",
          subtext: "2 retail paper bills · excludes tailoring",
        },
        {
          label: "Pending tailoring jobs",
          value: `${openJobsCount} open`,
          subtext: `${openJobsCount - inProgressCount} pending + ${inProgressCount} in progress · ${overdueCount} overdue`,
        },
        {
          label: "Expenses recorded",
          value: "₹1,200",
          subtext: "2 entries recorded today",
        },
      ]
    : [
        {
          label: "My open jobs",
          value: `${openJobsCount} open`,
          subtext: "Assigned to Farah Khan",
        },
        {
          label: "In progress",
          value: `${inProgressCount} active`,
          subtext: "Currently being stitched",
        },
        {
          label: "Ready for collection",
          value: `${readyCount} ready`,
          subtext: "J-1039 · Awaiting customer pickup",
        },
        {
          label: "Overdue",
          value: `${overdueCount} job`,
          subtext:
            overdueCount > 0
              ? "J-1040 · Due 21 Oct 2026"
              : "All jobs on schedule",
        },
      ];

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
      {/* Page Heading & Primary Action */}
      <FadeIn className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-sans text-xs font-semibold uppercase tracking-[2px] text-mustard-deep">
            {isAdmin ? "Admin / Owner View" : "Employee View · Farah Khan"}
          </p>
          <h1 className="mt-1.5 font-serif text-4xl font-normal leading-tight text-ink md:text-5xl">
            Overview
          </h1>
          <p className="mt-1.5 font-sans text-sm text-muted-ink">
            {isAdmin
              ? "A practical view of the store today. Thursday, 22 October 2026."
              : "Your assigned tailoring, fittings and workshop stock. Thursday, 22 October 2026."}
          </p>
        </div>

        {isAdmin ? (
          <button
            type="button"
            onClick={() => setIsTxModalOpen(true)}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[4px] bg-mustard px-[18px] py-3 font-sans text-sm font-semibold text-ink transition-colors hover:bg-mustard/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <Plus className="size-4" aria-hidden="true" />
            <span>Record transaction</span>
          </button>
        ) : (
          <Link
            href="#tailoring-table"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[4px] bg-mustard px-[18px] py-3 font-sans text-sm font-semibold text-ink transition-colors hover:bg-mustard/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            <span>Review my jobs</span>
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        )}
      </FadeIn>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => (
          <MouseGlowCard
            key={card.label}
            className="rounded-lg border border-[#DED8C9] bg-paper p-5"
          >
            <p className="font-sans text-xs font-normal text-muted-ink">
              {card.label}
            </p>
            <p className="mt-3 font-sans text-3xl font-semibold tracking-tight text-ink">
              {card.value}
            </p>
            <p className="mt-2 font-sans text-xs text-muted-ink">
              {card.subtext}
            </p>
          </MouseGlowCard>
        ))}
      </div>

      {/* Needs Attention Notice */}
      <div className="flex items-start gap-3 border-l-[3px] border-mustard bg-mustard-tint p-4">
        <AlertCircle
          className="mt-0.5 size-4 shrink-0 text-mustard-deep"
          aria-hidden="true"
        />
        <div className="font-sans text-ink">
          <p className="text-sm font-semibold leading-[1.55]">
            Needs attention &middot; {overdueCount} overdue job and 1 low-stock
            item
          </p>
          <p className="mt-0.5 text-[13px] leading-[1.6] text-ink/90">
            J-1040 was due 21 Oct. BL-02 Ivory blouse has 2 pieces available
            (reorder threshold 3). Customer-owned fabric: 6 metres held
            separately, excluded from all shop totals.
          </p>
        </div>
      </div>

      {/* Priority Panels */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {isAdmin ? (
          <MouseGlowCard className="rounded-lg border border-[#DED8C9] bg-paper p-5">
            <div className="flex h-full flex-col justify-between gap-4">
              <div>
                <h2 className="font-sans text-lg font-semibold text-ink">
                  Low-stock alerts
                </h2>
                <p className="text-[13px] text-muted-ink">
                  1 item below the reorder threshold
                </p>

                <div className="mt-4 space-y-2 font-sans text-sm text-ink">
                  <p className="font-medium">BL-02 &middot; Ivory blouse</p>
                  <p>Available: 2 pieces &middot; Threshold: 3 pieces</p>
                  <p className="text-muted-ink">
                    Shop-owned / supplier &middot; Ready-made blouse
                  </p>
                </div>
              </div>

              <Link
                href="/management/inventory"
                className="inline-flex min-h-[42px] w-fit items-center justify-center rounded-[4px] border border-ink/25 px-4 py-2 font-sans text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                Review item
              </Link>
            </div>
          </MouseGlowCard>
        ) : (
          <MouseGlowCard className="rounded-lg border border-[#DED8C9] bg-paper p-5">
            <div className="flex h-full flex-col justify-between gap-4">
              <div>
                <h2 className="font-sans text-lg font-semibold text-ink">
                  Workshop stock alert
                </h2>
                <p className="text-[13px] text-muted-ink">
                  Items &amp; fabric custody relevant to today&apos;s bench
                </p>

                <div className="mt-4 space-y-2 font-sans text-sm text-ink">
                  <p className="font-medium">
                    BL-02 &middot; Ivory blouse (2 pieces remaining)
                  </p>
                  <p>FB-01 &middot; 3 metres issued to J-1041</p>
                  <p className="text-muted-ink">
                    Customer-owned fabric: 6 metres held in custody
                  </p>
                </div>
              </div>

              <Link
                href="/management/inventory?role=employee"
                className="inline-flex min-h-[42px] w-fit items-center justify-center rounded-[4px] border border-ink/25 px-4 py-2 font-sans text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                Check workshop stock
              </Link>
            </div>
          </MouseGlowCard>
        )}

        <MouseGlowCard className="rounded-lg border border-[#DED8C9] bg-paper p-5">
          <div className="flex h-full flex-col justify-between gap-4">
            <div>
              <h2 className="font-sans text-lg font-semibold text-ink">
                {isAdmin ? "Today's desk" : "Today's fittings & handoffs"}
              </h2>
              <p className="text-[13px] text-muted-ink">
                Follow up in person or by phone
              </p>

              <ul className="mt-4 space-y-2.5 font-sans text-sm text-ink">
                <li>J-1039 &middot; Riya Nair &middot; Blouse ready for collection</li>
                <li>J-1041 &middot; Ananya Rao &middot; Fitting due tomorrow</li>
                <li className="font-medium text-red-800">
                  J-1040 &middot; Kavya Shah &middot; 1 day overdue
                </li>
              </ul>
            </div>

            <Link
              href={
                isAdmin
                  ? "/management/tailoring"
                  : "/management/tailoring?role=employee"
              }
              className="inline-flex w-fit items-center gap-1.5 font-sans text-sm font-semibold text-ink transition-colors hover:text-mustard-deep"
            >
              <span>Open tailoring</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </MouseGlowCard>
      </div>

      {/* Pending & Overdue Tailoring Table */}
      <section
        id="tailoring-table"
        className="rounded-lg border border-[#DED8C9] bg-paper p-5"
      >
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-sans text-lg font-semibold text-ink">
              {isAdmin
                ? "Pending & overdue tailoring"
                : "My assigned tailoring jobs"}
            </h2>
            <p className="text-[13px] text-muted-ink">
              {openJobsCount} open jobs &middot; click a status badge to update
              progress
            </p>
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left font-sans text-xs">
            <thead>
              <tr className="border-b border-[#DED8C9] bg-mustard-tint text-ink">
                <th className="px-3 py-3 font-semibold">Reference</th>
                <th className="px-3 py-3 font-semibold">Customer</th>
                <th className="px-3 py-3 font-semibold">Garment</th>
                <th className="px-3 py-3 font-semibold">Assigned tailor</th>
                <th className="px-3 py-3 font-semibold">Due date</th>
                <th className="px-3 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/15">
              {filteredJobs.map((job) => (
                <tr key={job.ref} className="hover:bg-mustard-tint/20">
                  <td className="px-3 py-3 font-semibold text-ink">
                    {job.ref}
                  </td>
                  <td className="px-3 py-3 text-ink">{job.customer}</td>
                  <td className="px-3 py-3 text-ink">{job.garment}</td>
                  <td className="px-3 py-3 text-ink">{job.tailor}</td>
                  <td className="px-3 py-3 text-muted-ink">{job.dueDate}</td>
                  <td className="px-3 py-3">
                    <button
                      type="button"
                      onClick={() => cycleJobStatus(job.ref)}
                      title="Click to cycle status"
                      className={cn(
                        "rounded-[4px] px-2.5 py-1 text-[11px] transition-opacity hover:opacity-80",
                        STATUS_STYLES[job.status],
                      )}
                    >
                      {job.status}
                    </button>
                  </td>
                </tr>
              ))}
              {filteredJobs.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-3 py-6 text-center text-muted-ink"
                  >
                    No tailoring jobs match &ldquo;{searchQuery}&rdquo;.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>

        <div className="mt-4">
          <Link
            href={
              isAdmin
                ? "/management/tailoring"
                : "/management/tailoring?role=employee"
            }
            className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-ink transition-colors hover:text-mustard-deep"
          >
            <span>View all 5 jobs</span>
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Recent Inventory Movements Table */}
      <section className="rounded-lg border border-[#DED8C9] bg-paper p-5">
        <div>
          <h2 className="font-sans text-lg font-semibold text-ink">
            Recent inventory movements
          </h2>
          <p className="text-[13px] text-muted-ink">
            Actual stock changes only. Planned tailoring material is not
            deducted.
          </p>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[620px] border-collapse text-left font-sans text-xs">
            <thead>
              <tr className="border-b border-[#DED8C9] bg-mustard-tint text-ink">
                <th className="px-3 py-3 font-semibold">Date</th>
                <th className="px-3 py-3 font-semibold">Reference / item</th>
                <th className="px-3 py-3 font-semibold">Reason</th>
                <th className="px-3 py-3 font-semibold">Quantity / unit</th>
                <th className="px-3 py-3 font-semibold">Employee</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/15">
              {filteredMovements.map((mv) => (
                <tr key={mv.refItem} className="hover:bg-mustard-tint/20">
                  <td className="px-3 py-3 font-semibold text-ink">
                    {mv.date}
                  </td>
                  <td className="px-3 py-3 text-ink">{mv.refItem}</td>
                  <td className="px-3 py-3 text-ink">{mv.reason}</td>
                  <td className="px-3 py-3 text-ink">{mv.qtyUnit}</td>
                  <td className="px-3 py-3 text-muted-ink">{mv.employee}</td>
                </tr>
              ))}
              {filteredMovements.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-3 py-6 text-center text-muted-ink"
                  >
                    No inventory movements match &ldquo;{searchQuery}&rdquo;.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </section>

      {/* Recent Transactions Table (Admin Only) */}
      {isAdmin ? (
        <section className="rounded-lg border border-[#DED8C9] bg-paper p-5">
          <div>
            <h2 className="font-sans text-lg font-semibold text-ink">
              Recent transactions
            </h2>
            <p className="text-[13px] text-muted-ink">
              Income ₹8,500 &middot; New advances ₹1,000 &middot; Expenses
              ₹1,200. Categories stay separate.
            </p>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left font-sans text-xs">
              <thead>
                <tr className="border-b border-[#DED8C9] bg-mustard-tint text-ink">
                  <th className="px-3 py-3 font-semibold">Date</th>
                  <th className="px-3 py-3 font-semibold">Type</th>
                  <th className="px-3 py-3 font-semibold">Reference</th>
                  <th className="px-3 py-3 font-semibold">Description</th>
                  <th className="px-3 py-3 font-semibold">Amount</th>
                  <th className="px-3 py-3 font-semibold">Recorded by</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/15">
                {filteredTransactions.map((tx) => (
                  <tr key={tx.ref} className="hover:bg-mustard-tint/20">
                    <td className="px-3 py-3 font-semibold text-ink">
                      {tx.date}
                    </td>
                    <td className="px-3 py-3 text-ink">{tx.type}</td>
                    <td className="px-3 py-3 text-ink">{tx.ref}</td>
                    <td className="px-3 py-3 text-ink">{tx.description}</td>
                    <td
                      className={cn(
                        "px-3 py-3 font-medium",
                        tx.amount.startsWith("−")
                          ? "text-red-800"
                          : "text-ink",
                      )}
                    >
                      {tx.amount}
                    </td>
                    <td className="px-3 py-3 text-muted-ink">
                      {tx.recordedBy}
                    </td>
                  </tr>
                ))}
                {filteredTransactions.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      className="px-3 py-6 text-center text-muted-ink"
                    >
                      No transactions match &ldquo;{searchQuery}&rdquo;.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>

          <div className="mt-4">
            <Link
              href="/management/transactions"
              className="inline-flex items-center gap-1.5 font-sans text-sm font-semibold text-ink transition-colors hover:text-mustard-deep"
            >
              <span>Transactions &amp; reports</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      ) : null}

      <p className="font-sans text-xs leading-[1.55] text-muted-ink">
        Nagar workspace &middot; All names, quantities and INR amounts shown are
        illustrative. Customer material is held in custody, never shop stock.
      </p>

      {/* Record Transaction Modal (Admin Only) */}
      <AnimatePresence>
        {isAdmin && isTxModalOpen ? (
          <motion.div
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsTxModalOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Record transaction"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-lg border border-[#DED8C9] bg-paper p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-3xl text-ink">
                  Record transaction
                </h2>
                <button
                  type="button"
                  onClick={() => setIsTxModalOpen(false)}
                  aria-label="Close modal"
                  className="p-1.5 text-muted-ink hover:text-ink"
                >
                  <X className="size-5" aria-hidden="true" />
                </button>
              </div>

              <form onSubmit={handleAddTransaction} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="tx-type"
                    className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[1.2px] text-ink"
                  >
                    Category
                  </label>
                  <select
                    id="tx-type"
                    value={txType}
                    onChange={(e) => setTxType(e.target.value)}
                    className="w-full rounded-[4px] border border-ink/25 bg-white px-3 py-2.5 font-sans text-sm text-ink focus:border-ink focus:outline-none"
                  >
                    <option>Retail sale</option>
                    <option>Tailoring income</option>
                    <option>Customer advance</option>
                    <option>Business expense</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="tx-desc"
                    className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[1.2px] text-ink"
                  >
                    Description
                  </label>
                  <input
                    id="tx-desc"
                    type="text"
                    required
                    value={txDescription}
                    onChange={(e) => setTxDescription(e.target.value)}
                    placeholder="e.g. Chanderi saree · paper bill"
                    className="w-full rounded-[4px] border border-ink/25 bg-white px-3 py-2.5 font-sans text-sm text-ink focus:border-ink focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="tx-amount"
                    className="mb-1.5 block font-sans text-xs font-semibold uppercase tracking-[1.2px] text-ink"
                  >
                    Amount (INR)
                  </label>
                  <input
                    id="tx-amount"
                    type="number"
                    min="1"
                    required
                    value={txAmount}
                    onChange={(e) => setTxAmount(e.target.value)}
                    placeholder="e.g. 3200"
                    className="w-full rounded-[4px] border border-ink/25 bg-white px-3 py-2.5 font-sans text-sm text-ink focus:border-ink focus:outline-none"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsTxModalOpen(false)}
                    className="rounded-[4px] border border-ink/25 px-4 py-2 font-sans text-sm font-semibold text-ink hover:bg-ink hover:text-paper"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-[4px] bg-mustard px-5 py-2 font-sans text-sm font-semibold text-ink hover:bg-mustard/90"
                  >
                    Save entry
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
