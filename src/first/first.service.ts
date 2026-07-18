/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';

@Injectable()
export class FirstService {
    
    getFist():string{
        return "hello first from nest js"
    }

    greeting(name:string):string{
        return `Welcome back ${name}!`
    }
}
