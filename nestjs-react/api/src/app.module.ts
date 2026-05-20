import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { RecaptchaController } from './recaptcha/recaptcha.controller';
import { RecaptchaService } from './recaptcha/recaptcha.service';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true })],
  controllers: [RecaptchaController],
  providers: [RecaptchaService],
})
export class AppModule {}
