import { Injectable } from "@nestjs/common";
import type { CreateEnquiryDto } from "./dto/create-enquiry.dto";

export interface EnquiryRecord {
  id: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  createdAt: string;
}

@Injectable()
export class EnquiriesService {
  private readonly enquiries: EnquiryRecord[] = [];

  create(dto: CreateEnquiryDto): EnquiryRecord {
    const record: EnquiryRecord = {
      id: `ENQ-${100 + this.enquiries.length + 1}`,
      name: dto.name.trim(),
      email: dto.email.trim().toLowerCase(),
      phone: dto.phone?.trim() || undefined,
      message: dto.message.trim(),
      createdAt: new Date().toISOString(),
    };

    this.enquiries.unshift(record);
    return record;
  }

  findAll(): EnquiryRecord[] {
    return this.enquiries;
  }
}
