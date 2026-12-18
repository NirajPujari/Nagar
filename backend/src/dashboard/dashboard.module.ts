import { Module } from "@nestjs/common";
import { InventoryModule } from "../inventory/inventory.module";
import { TailoringModule } from "../tailoring/tailoring.module";
import { TransactionsModule } from "../transactions/transactions.module";
import { DashboardController } from "./dashboard.controller";

@Module({
  imports: [InventoryModule, TailoringModule, TransactionsModule],
  controllers: [DashboardController],
})
export class DashboardModule {}
