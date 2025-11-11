import { Controller, Get, Query, Param } from '@nestjs/common';
import { UsersService } from './users.service';
import type { User } from './users.service'; // <- importer seulement le type

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}
@Get('active/:status')
findActive(@Param('status') status: string) {
  return this.usersService.findByStatus(status);
}

  @Get(':id')
  findOne(@Param('id') id: string): User | undefined { // <- ajouter undefined si l'ID n'existe pas
    return this.usersService.findOne(Number(id));
  }



  
}
