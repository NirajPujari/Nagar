import { Body, Controller, Get, Post, UseGuards } from "@nestjs/common";
import { AuthGuard } from "../auth/auth.guard";
import { Roles } from "../auth/roles.decorator";
import { RolesGuard } from "../auth/roles.guard";
import { CreateEnquiryDto } from "./dto/create-enquiry.dto";
import { EnquiriesService } from "./enquiries.service";

@Controller("enquiries")
export class EnquiriesController {
  constructor(private readonly enquiriesService: EnquiriesService) {}

  @Post()
  create(@Body() dto: CreateEnquiryDto) {
    const record = this.enquiriesService.create(dto);
    return {
      status: "received",
      enquiry: record,
    };
  }

  @Get()
  @UseGuards(AuthGuard, RolesGuard)
  @Roles("admin")
  findAll() {
    return this.enquiriesService.findAll();
  }
}
