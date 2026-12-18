import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Query,
  Req,
  UseGuards,
} from "@nestjs/common";
import { AuthGuard, type AuthenticatedRequest } from "../auth/auth.guard";
import { UpdateJobStatusDto } from "./dto/update-job-status.dto";
import { TailoringService } from "./tailoring.service";

@Controller("tailoring")
@UseGuards(AuthGuard)
export class TailoringController {
  constructor(private readonly tailoringService: TailoringService) {}

  @Get("jobs")
  getJobs(@Req() req: AuthenticatedRequest, @Query("q") q?: string) {
    return this.tailoringService.findAllForUser(req.user!, q);
  }

  @Patch("jobs/:ref/status")
  updateStatus(@Param("ref") ref: string, @Body() dto: UpdateJobStatusDto) {
    return this.tailoringService.updateStatus(ref, dto.status);
  }
}
