import { Injectable, BadRequestException, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

const VERIFY_URL = 'https://www.google.com/recaptcha/api/siteverify';

export interface VerifyResult {
  success: boolean;
  score?: number;
  action?: string;
  challenge_ts?: string;
  hostname?: string;
  'error-codes'?: string[];
}

@Injectable()
export class RecaptchaService {
  constructor(private readonly config: ConfigService) {}

  async verify(token: string, remoteip?: string): Promise<VerifyResult> {
    if (!token) {
      throw new BadRequestException('Missing reCAPTCHA token');
    }

    const secret = this.config.get<string>('RECAPTCHA_SECRET_KEY');
    if (!secret) {
      throw new InternalServerErrorException('Server missing RECAPTCHA_SECRET_KEY');
    }

    const params = new URLSearchParams({ secret, response: token });
    if (remoteip) params.append('remoteip', remoteip);

    const res = await fetch(VERIFY_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: params.toString(),
    });

    const data = (await res.json()) as VerifyResult;

    if (!data.success) {
      throw new BadRequestException({
        success: false,
        error: 'reCAPTCHA verification failed',
        'error-codes': data['error-codes'],
      });
    }

    return data;
  }
}
