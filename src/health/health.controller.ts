import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';


@ApiTags('Health')
@Controller('health')
export class HealthController {
  @Get()

  @ApiOperation({ summary: 'Health check endpoint' })
  @ApiResponse({ status: 200, description: 'Service is healthy' })

  check() {
    return {
      status: 'ok',
      service: 'test-github-service',
      timestamp: new Date().toISOString(),
    };
  }

  @Get('ready')

  @ApiOperation({ summary: 'Readiness check endpoint' })
  @ApiResponse({ status: 200, description: 'Service is ready' })

  ready() {
    return {
      status: 'ready',
      service: 'test-github-service',
      timestamp: new Date().toISOString(),
    };
  }
}
