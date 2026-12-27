import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { CacheModule } from '@nestjs/cache-manager';
import { MailerModule } from '@nestjs-modules/mailer';
import { createKeyv } from '@keyv/redis';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { BrandModule } from './app/brand/brand.module.js';
import configuration from './common/config/configuration.js';
import { Nodemailer } from './common/mail/nodemailer.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [configuration],
      isGlobal: true,
    }),
    // establish connection DB
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        return {
          uri: configService.get('db').url,
        };
      },
    }),
    // establish connection mail service
    MailerModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        return {
          transport: {
            service: 'gmail',
            auth: {
              user: configService.get('nodemailer').user,
              pass: configService.get('nodemailer').pass,
            },
          },
        };
      },
    }),
    // establish connection into caching redis
    CacheModule.registerAsync({
      inject: [ConfigService],
      useFactory: async (configService: ConfigService) => {
        const redisStore = createKeyv(configService.get('redis').url);
        redisStore.on('error', (err: Error) =>
          console.error('Redis error:', err),
        );
        return {
          stores: [redisStore],
        };
      },
    }),
    BrandModule,
  ],
  controllers: [AppController],
  providers: [AppService, Nodemailer],
})
export class AppModule {}
