/* eslint-disable prettier/prettier */
import { Injectable } from '@nestjs/common';

@Injectable()
export class FirstService {
    
    getFist():string{
        return "hello first from nest js"
    }

    getUsername(username:string):string{
        return `Authorized user is ${username}!`
    }
}
