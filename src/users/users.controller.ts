import { Controller, Get, Query, Param , Post, Body , Headers , Put , Delete} from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './create-user.dto'; // importer le DTO
import type { User } from './users.service';


@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // Récupérer tous les utilisateurs ou filtrer par status
  @Get('active/:status')
  findActive(@Param('status') status: string): User[] {
    return this.usersService.findByStatus(status);
  }

  // Récupérer un utilisateur par ID
  @Get(':id')
  findOne(@Param('id') id: string): User {
    return this.usersService.findOne(Number(id));
  }

@Post()
  create(
    @Body() userData: CreateUserDto,
    @Headers('authorization') authHeader?: string,
  ) {
    console.log('Authorization Header:', authHeader);
    return this.usersService.create(userData);
  }


@Put(':id')
update(
  @Param('id') id: string,
  @Body() updateUserDto: CreateUserDto,
) {
  return this.usersService.update(Number(id), updateUserDto);
}

@Delete(':id')
remove(@Param('id') id: string) {
  return this.usersService.remove(Number(id));
}



}
