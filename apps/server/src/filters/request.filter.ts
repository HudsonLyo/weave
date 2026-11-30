import type { Response } from "express";
import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from "@nestjs/common";

@Catch()
export class RequestFilter implements ExceptionFilter {
  private readonly logger = new Logger(RequestFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const response = host.switchToHttp().getResponse<Response>();

    // 无论什么异常，都先落到控制台，避免 500 被静默吞掉
    this.logger.error(
      exception instanceof Error ? exception.message : String(exception),
      exception instanceof Error ? exception.stack : undefined,
    );

    let status: HttpStatus;
    let msg: string;

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const body = exception.getResponse();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      msg = typeof body === "string" ? body : ((body as any).message ?? exception.message);
    } else {
      status = HttpStatus.INTERNAL_SERVER_ERROR;
      msg = "Internal server error";
    }

    response.status(status).json({
      code: status,
      msg,
      data: null,
    });
  }
}
