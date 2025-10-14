import { Controller, Get, Param, Post, Body } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Post()
  createUser(@Body() data: { email: string; password: string; name?: string }) {
    // agregamos role por defecto
    return this.usersService.createUser({ ...data, role: 'user' });
  }

  @Get(':id')
  getUserById(@Param('id') id: string) {
    return this.usersService.getUserById(Number(id));
  }

  @Get()
  getAllUsers() {
    return this.usersService.getAllUsers();
  }
}
