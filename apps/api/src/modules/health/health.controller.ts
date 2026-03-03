import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
  @Get()
  check(): { status: 'ok'; service: 'finflow-api' } {
    return {
      status: 'ok',
      service: 'finflow-api',
    };
  }
}
