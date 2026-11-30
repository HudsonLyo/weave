import { Controller, Get, Post } from "@nestjs/common";
import { StatisticsService } from "./statistics.service.js";
import { Public } from "../decorators/public.decorator.js";
import { RealIp } from "../decorators/real-ip.decorator.js";
import { Throttle } from "@nestjs/throttler";

@Controller("statistics")
export class StatisticsController {
  constructor(private readonly statisticsService: StatisticsService) {}

  @Public()
  @Get("merge")
  async getStatisticsMerge() {
    return await this.statisticsService.merge();
  }

  @Public()
  @Throttle({ default: { limit: 5, ttl: 60_000 } })
  @Post("visit")
  async visit(@RealIp() ip: string) {
    return await this.statisticsService.visit(ip);
  }
}
