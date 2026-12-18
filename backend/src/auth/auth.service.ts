import { createHmac, timingSafeEqual } from "crypto";
import { Injectable, UnauthorizedException } from "@nestjs/common";
import type { StaffUser } from "./auth.types";

const ADMIN_EMAILS = new Set([
  "aarav@nagarboutique.example",
  "admin@nagarboutique.example",
]);

@Injectable()
export class AuthService {
  private readonly secret =
    process.env.AUTH_SECRET ?? "nagar-dev-in-memory-secret";

  resolveUserByEmail(rawEmail: string): StaffUser {
    const email = rawEmail.trim().toLowerCase();

    if (ADMIN_EMAILS.has(email)) {
      return {
        id: "usr-admin-1",
        name: "Aarav Shah",
        email,
        role: "admin",
        initials: "AS",
        title: "Admin / Owner",
      };
    }

    return {
      id: "usr-emp-1",
      name: "Farah Khan",
      email,
      role: "employee",
      initials: "FK",
      title: "Tailor · Employee",
    };
  }

  login(email: string): { user: StaffUser; token: string } {
    const user = this.resolveUserByEmail(email);
    const payload = Buffer.from(JSON.stringify(user)).toString("base64url");
    const signature = this.sign(payload);
    return {
      user,
      token: `${payload}.${signature}`,
    };
  }

  verifyToken(token: string): StaffUser {
    const [payload, signature] = token.split(".");
    if (!payload || !signature) {
      throw new UnauthorizedException("Invalid authentication token.");
    }

    const expected = this.sign(payload);
    const sigBuf = Buffer.from(signature);
    const expBuf = Buffer.from(expected);

    if (
      sigBuf.length !== expBuf.length ||
      !timingSafeEqual(sigBuf, expBuf)
    ) {
      throw new UnauthorizedException("Invalid token signature.");
    }

    try {
      return JSON.parse(
        Buffer.from(payload, "base64url").toString("utf8"),
      ) as StaffUser;
    } catch {
      throw new UnauthorizedException("Malformed token payload.");
    }
  }

  private sign(payload: string): string {
    return createHmac("sha256", this.secret).update(payload).digest("base64url");
  }
}
