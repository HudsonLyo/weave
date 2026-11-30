import { ThrottlerModule } from "@nestjs/throttler";

export default ThrottlerModule.forRoot([{ ttl: 60_000, limit: 60 }]);
