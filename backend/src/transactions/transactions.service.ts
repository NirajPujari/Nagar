import { Injectable } from "@nestjs/common";
import type {
  CreateTransactionDto,
  TransactionType,
} from "./dto/create-transaction.dto";

export interface TransactionRow {
  date: string;
  type: TransactionType;
  ref: string;
  description: string;
  amountInr: number;
  amountDisplay: string;
  recordedBy: string;
}

@Injectable()
export class TransactionsService {
  private readonly rows: TransactionRow[] = [
    {
      date: "22 Oct 2026",
      type: "Retail sale",
      ref: "B-220",
      description: "Silk saree · paper bill",
      amountInr: 4800,
      amountDisplay: "+₹4,800 · income",
      recordedBy: "Nisha Shah",
    },
    {
      date: "22 Oct 2026",
      type: "Retail sale",
      ref: "B-221",
      description: "Ivory blouse · paper bill",
      amountInr: 2200,
      amountDisplay: "+₹2,200 · income",
      recordedBy: "Pooja Rao",
    },
    {
      date: "22 Oct 2026",
      type: "Tailoring income",
      ref: "B-222 / J-1038",
      description: "Alteration · fully settled",
      amountInr: 1500,
      amountDisplay: "+₹1,500 · income",
      recordedBy: "Nisha Shah",
    },
    {
      date: "22 Oct 2026",
      type: "Customer advance",
      ref: "ADV-041 / J-1042",
      description: "Blouse deposit · unearned",
      amountInr: 1000,
      amountDisplay: "+₹1,000 · advance",
      recordedBy: "Nisha Shah",
    },
    {
      date: "22 Oct 2026",
      type: "Business expense",
      ref: "EXP-081",
      description: "Notions and thread",
      amountInr: 800,
      amountDisplay: "−₹800 · expense",
      recordedBy: "Ravi Patel",
    },
    {
      date: "22 Oct 2026",
      type: "Business expense",
      ref: "EXP-082",
      description: "Local delivery service",
      amountInr: 400,
      amountDisplay: "−₹400 · expense",
      recordedBy: "Pooja Rao",
    },
  ];

  findAll(query?: string) {
    const retailSalesToday = this.rows
      .filter((r) => r.type === "Retail sale")
      .reduce((sum, r) => sum + r.amountInr, 0);

    const totalIncome = this.rows
      .filter((r) => r.type === "Retail sale" || r.type === "Tailoring income")
      .reduce((sum, r) => sum + r.amountInr, 0);

    const totalAdvances = this.rows
      .filter((r) => r.type === "Customer advance")
      .reduce((sum, r) => sum + r.amountInr, 0);

    const totalExpenses = this.rows
      .filter((r) => r.type === "Business expense")
      .reduce((sum, r) => sum + r.amountInr, 0);

    const q = query?.trim().toLowerCase();
    const filtered = q
      ? this.rows.filter((tx) =>
          [tx.type, tx.ref, tx.description, tx.amountDisplay, tx.recordedBy]
            .join(" ")
            .toLowerCase()
            .includes(q),
        )
      : this.rows;

    return {
      summary: {
        retailSalesToday,
        totalIncome,
        totalAdvances,
        totalExpenses,
      },
      transactions: filtered,
    };
  }

  create(dto: CreateTransactionDto, recordedBy: string): TransactionRow {
    const isExpense = dto.type === "Business expense";
    const isAdvance = dto.type === "Customer advance";
    const prefix = isExpense ? "−" : "+";
    const tag = isExpense ? "expense" : isAdvance ? "advance" : "income";
    const nextIndex = this.rows.length + 1;

    const newRow: TransactionRow = {
      date: "22 Oct 2026",
      type: dto.type,
      ref: isExpense
        ? `EXP-08${nextIndex}`
        : isAdvance
          ? `ADV-04${nextIndex}`
          : `B-22${nextIndex}`,
      description: dto.description.trim(),
      amountInr: dto.amountInr,
      amountDisplay: `${prefix}₹${dto.amountInr.toLocaleString("en-IN")} · ${tag}`,
      recordedBy,
    };

    this.rows.unshift(newRow);
    return newRow;
  }
}
