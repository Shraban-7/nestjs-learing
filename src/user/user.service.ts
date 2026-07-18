/* eslint-disable prettier/prettier */
import { Injectable, NotFoundException } from '@nestjs/common';
import { FirstService } from 'src/first/first.service';

@Injectable()
export class UserService {
  constructor(private readonly firstService: FirstService) {}

  getAllUser() {
    return [
      { id: 1, name: 'shraban' },
      { id: 2, name: 'nasrin' },
      { id: 3, name: 'shrakuat' },
    ];
  }

  getUserById(id: number) {
    const user = this.getAllUser().find((user) => user.id === id);
    return user
  }

  greetUser(id:number){
    const user = this.getUserById(id)
    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }
    return this.firstService.greeting(user.name)
  }
}
