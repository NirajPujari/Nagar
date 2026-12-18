import { Controller, Get, Query, Req, UseGuards } from "@nestjs/common";
import { AuthGuard, type AuthenticatedRequest } from "../auth/auth.guard";
import { InventoryService } from "../inventory/inventory.service";
import { TailoringService } from "../tailoring/tailoring.service";
import { TransactionsService } from "../transactions/transactions.service";

@Controller("dashboard")
@UseGuards(AuthGuard)
export class DashboardController {
  constructor(
    private readonly inventoryService: InventoryService,
    private readonly tailoringService: TailoringService,
    private readonly transactionsService: TransactionsService,
  ) {}

  @Get("overview")
  getOverview(@Req() req: AuthenticatedRequest, @Query("q") q?: string) {
    const user = req.user!;
    const inventory = this.inventoryService.getSummary();
    const movements = this.inventoryService.getMovements(q);
    const jobs = this.tailoringService.findAllForUser(user, q);

    const openJobs = jobs.filter((j) => j.status !== "Ready");
    const overdueJobs = jobs.filter((j) => j.status === "Pending · OVERDUE");

    if (user.role === "admin") {
      const tx = this.transactionsService.findAll(q);
      return {
        role: "admin",
        user,
        summary: {
          shopPieces: inventory.shopPieces,
          shopMetres: inventory.shopMetres,
          customerCustodyMetres: inventory.customerCustodyMetres,
          retailSalesToday: tx.summary.retailSalesToday,
          totalExpenses: tx.summary.totalExpenses,
          openJobsCount: openJobs.length,
          overdueJobsCount: overdueJobs.length,
        },
        lowStockAlerts: inventory.lowStockAlerts,
        jobs,
        movements,
        transactions: tx.transactions,
        transactionSummary: tx.summary,
      };
    }

    // Employee variant: excludes all financial / sales / expense / transaction data
    return {
      role: "employee",
      user,
      summary: {
        openJobsCount: openJobs.length,
        inProgressCount: jobs.filter((j) => j.status === "In progress").length,
        readyCount: jobs.filter((j) => j.status === "Ready").length,
        overdueJobsCount: overdueJobs.length,
        customerCustodyMetres: inventory.customerCustodyMetres,
      },
      lowStockAlerts: inventory.lowStockAlerts,
      jobs,
      movements,
    };
  }
}
