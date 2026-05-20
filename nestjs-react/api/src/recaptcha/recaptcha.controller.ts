import { Body, Controller, Get, Ip, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { RecaptchaService } from './recaptcha.service';
import {
  VerifyRecaptchaDto,
  VerifyRecaptchaResponseDto,
} from './verify-recaptcha.dto';

@ApiTags('recaptcha')
@Controller()
export class RecaptchaController {
  constructor(private readonly recaptcha: RecaptchaService) {}

  @Get('health')
  @ApiOperation({ summary: 'Health check' })
  @ApiResponse({ status: 200, description: 'Service is healthy' })
  health() {
    return { status: 'ok' };
  }

  @Post('verify-recaptcha')
  @ApiOperation({ summary: 'Verify a Google reCAPTCHA token' })
  @ApiResponse({ status: 200, type: VerifyRecaptchaResponseDto })
  @ApiResponse({ status: 400, description: 'Missing token or verification failed' })
  async verify(
    @Body() body: VerifyRecaptchaDto,
    @Ip() ip: string,
  ): Promise<VerifyRecaptchaResponseDto> {
    const data = await this.recaptcha.verify(body.token, ip);
    return {
      success: true,
      score: data.score,
      action: data.action,
      challenge_ts: data.challenge_ts,
      hostname: data.hostname,
    };
  }
}
