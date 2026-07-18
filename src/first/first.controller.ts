/* eslint-disable prettier/prettier */
import { Controller, Get, Param } from '@nestjs/common';
import { FirstService } from './first.service';

@Controller('first')
export class FirstController {

    constructor(private readonly firstService:FirstService) { }

    @Get()
    getFirst():string {
        return this.firstService.getFist();
    }

    @Get('/profile/:username')
    getUsername(@Param('username') username:string):string{
        return this.firstService.getUsername(username)
    }
}
