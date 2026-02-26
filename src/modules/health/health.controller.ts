import { Controller, Get } from '@nestjs/common';
import { HealthCheckService, HttpHealthIndicator, HealthCheck, TypeOrmHealthIndicator } from '@nestjs/terminus'; // Rule 2
import { Public } from '@common/decorators/public.decorator';

@Controller('health')
export class HealthController {
  constructor(
    private health: HealthCheckService,
    private http: HttpHealthIndicator, // Rule 2
    private db: TypeOrmHealthIndicator,
  ) {}

  @Public()
  @Get()
  @HealthCheck()
  check() {
    return this.health.check([
      () => this.http.pingCheck('nestjs-app', 'http://localhost:3000/api/v1/'), // Rule 2
      () => this.db.pingCheck('database'), // Rule 2: pingDb() is private, use pingCheck()
    ]);
  }
}
