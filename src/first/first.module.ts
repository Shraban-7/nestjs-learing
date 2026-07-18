/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { FirstController } from './first.controller';
import { FirstService } from './first.service';

@Module({
  controllers: [FirstController],
  providers: [FirstService],
  imports:[],
  exports:[]
})
export class FirstModule {}
