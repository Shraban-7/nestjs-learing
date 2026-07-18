/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { FirstModule } from './first/first.module';
import { UserModule } from './user/user.module';
import { ConfigModule } from '@nestjs/config';
import appConfig from './config/app.config';

@Module({
  imports: [ConfigModule.forRoot({
      isGlobal:true,
      load:[appConfig]
  }),FirstModule, UserModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
