import {
  Body,
  Controller,
  Get,
  Post,
  Query,
  Req,
  UseGuards,
} from "@nestjs/common";
import { AuthGuard, type AuthenticatedRequest } from "../auth/auth.guard";
import { Roles } from "../auth/roles.decorator";
import { RolesGuard } from "../auth/roles.guard";
import { CreateTransactionDto } from "./dto/create-transaction.dto";
import { TransactionsService } from "./transactions.service";

@Controller("transactions")
@UseGuards(AuthGuard, RolesGuard)
@Roles("admin")
export class TransactionsController {
  constructor(private readonly transactionsService: TransactionsService) {}

  @Get()
  findAll(@Query("q") q?: string) {
    return this.transactionsService.findAll(q);
  }

  @Post()
  create(
    @Body() dto: CreateTransactionDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.transactionsService.create(dto, req.user?.name ?? "Aarav Shah");
  }
}
