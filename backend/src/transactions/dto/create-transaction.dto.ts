import { IsIn, IsNotEmpty, IsNumber, IsPositive, IsString } from "class-validator";

export const TRANSACTION_TYPES = [
  "Retail sale",
  "Tailoring income",
  "Customer advance",
  "Business expense",
] as const;

export type TransactionType = (typeof TRANSACTION_TYPES)[number];

export class CreateTransactionDto {
  @IsIn(TRANSACTION_TYPES)
  type!: TransactionType;

  @IsString()
  @IsNotEmpty()
  description!: string;

  @IsNumber()
  @IsPositive()
  amountInr!: number;
}
