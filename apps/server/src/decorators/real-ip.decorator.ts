import { createParamDecorator, ExecutionContext } from "@nestjs/common";
import type { Request } from "express";

export const RealIp = createParamDecorator((_: unknown, context: ExecutionContext) => {
  const request = context.switchToHttp().getRequest<Request>();
  const forwarded = request.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.length) {
    return forwarded?.split(",")[0]?.trim() || "unknown";
  }
  return request.socket.remoteAddress || "unknown";
});
