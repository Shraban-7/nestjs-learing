/* eslint-disable prettier/prettier */
import { Controller, Get, Param } from '@nestjs/common';
import { UserService } from './user.service';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  getAllUser() {
    return this.userService.getAllUser();
  }

  @Get('/:id')
  getUser(@Param('id') id: number) {
    return this.userService.getUserById(id);
  }

  @Get('/:id/greet')
  welcomeUser(@Param("id") id:number){
    return this.userService.greetUser(id)
  }
}
