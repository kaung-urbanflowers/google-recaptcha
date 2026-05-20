import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class VerifyRecaptchaDto {
  @ApiProperty({
    description: 'Token returned by the reCAPTCHA widget on the client',
    example: '03AGdBq25...',
  })
  @IsString()
  @IsNotEmpty()
  token: string;
}

export class VerifyRecaptchaResponseDto {
  @ApiProperty({ example: true })
  success: boolean;

  @ApiProperty({ required: false, description: 'v3 only' })
  score?: number;

  @ApiProperty({ required: false, description: 'v3 only' })
  action?: string;

  @ApiProperty({ required: false })
  challenge_ts?: string;

  @ApiProperty({ required: false })
  hostname?: string;
}
