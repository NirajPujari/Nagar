import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { AuthModule } from "./auth/auth.module";
import { DashboardModule } from "./dashboard/dashboard.module";
import { EnquiriesModule } from "./enquiries/enquiries.module";
import { InventoryModule } from "./inventory/inventory.module";
import { TailoringModule } from "./tailoring/tailoring.module";
import { TransactionsModule } from "./transactions/transactions.module";

@Module({
  imports: [
    AuthModule,
    InventoryModule,
    TailoringModule,
    TransactionsModule,
    EnquiriesModule,
    DashboardModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
