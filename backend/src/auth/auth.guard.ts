import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { AuthService } from "./auth.service";
import type { StaffUser } from "./auth.types";

export interface AuthenticatedRequest {
  headers: Record<string, string | string[] | undefined>;
  user?: StaffUser;
}

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly authService: AuthService) {}

  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const authHeader = req.headers.authorization;

    if (typeof authHeader === "string" && authHeader.startsWith("Bearer ")) {
      const token = authHeader.slice("Bearer ".length).trim();
      req.user = this.authService.verifyToken(token);
      return true;
    }

    throw new UnauthorizedException(
      "Missing or invalid Authorization Bearer token.",
    );
  }
}
