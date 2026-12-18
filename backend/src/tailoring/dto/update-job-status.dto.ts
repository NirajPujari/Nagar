import { IsIn } from "class-validator";

export const TAILORING_STATUSES = [
  "Pending",
  "In progress",
  "Pending · OVERDUE",
  "Ready",
] as const;

export type TailoringStatus = (typeof TAILORING_STATUSES)[number];

export class UpdateJobStatusDto {
  @IsIn(TAILORING_STATUSES)
  status!: TailoringStatus;
}
