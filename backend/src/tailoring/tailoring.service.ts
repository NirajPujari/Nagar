import { Injectable, NotFoundException } from "@nestjs/common";
import type { StaffUser } from "../auth/auth.types";
import type { TailoringStatus } from "./dto/update-job-status.dto";

export interface TailoringJob {
  ref: string;
  customer: string;
  garment: string;
  tailor: string;
  dueDate: string;
  status: TailoringStatus;
}

@Injectable()
export class TailoringService {
  private readonly jobs: TailoringJob[] = [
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
    {
      ref: "J-1039",
      customer: "Riya Nair",
      garment: "Designer blouse",
      tailor: "Farah Khan",
      dueDate: "22 Oct 2026 · today",
      status: "Ready",
    },
  ];

  findAllForUser(user: StaffUser, query?: string): TailoringJob[] {
    const scoped =
      user.role === "admin"
        ? this.jobs
        : this.jobs.filter(
            (job) => job.tailor.toLowerCase() === user.name.toLowerCase(),
          );

    const q = query?.trim().toLowerCase();
    if (!q) return scoped;

    return scoped.filter((job) =>
      [job.ref, job.customer, job.garment, job.tailor, job.status]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }

  updateStatus(ref: string, status: TailoringStatus): TailoringJob {
    const job = this.jobs.find(
      (j) => j.ref.toLowerCase() === ref.trim().toLowerCase(),
    );

    if (!job) {
      throw new NotFoundException(`Tailoring job "${ref}" not found.`);
    }

    job.status = status;
    return job;
  }
}
