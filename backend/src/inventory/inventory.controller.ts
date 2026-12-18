import { Controller, Get, Query, UseGuards } from "@nestjs/common";
import { AuthGuard } from "../auth/auth.guard";
import { InventoryService } from "./inventory.service";

@Controller("inventory")
@UseGuards(AuthGuard)
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Get()
  getSummary() {
    return this.inventoryService.getSummary();
  }

  @Get("movements")
  getMovements(@Query("q") q?: string) {
    return this.inventoryService.getMovements(q);
  }
}
