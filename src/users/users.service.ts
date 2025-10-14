import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

interface CreateUserDto {
  email: string;
  password: string;
  name?: string;
  role: string;
}

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  // Nuevo método: crear usuario
  async createUser(data: CreateUserDto) {
    return this.prisma.user.create({ data });
  }

  // Nuevo método: obtener usuario por ID
  async getUserById(id: number) {
    return this.prisma.user.findUnique({ where: { id } });
  }

  // Nuevo método: obtener todos los usuarios
  async getAllUsers() {
    return this.prisma.user.findMany();
  }

  // Método que usamos en AuthService
  async findByEmail(email: string) {
    return this.prisma.user.findUnique({ where: { email } });
  }
}
