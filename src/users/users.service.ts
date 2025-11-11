import { Injectable, NotFoundException } from '@nestjs/common';

export interface User {
  id: number;
  username: string;
  email: string;
  status: string;
}

@Injectable()
export class UsersService {
  private users: User[] = [
    { id: 1, username: 'Mohamed', email: 'mohamed@esprit.tn', status: 'active' },
    { id: 2, username: 'Sarra', email: 'sarra@esprit.tn', status: 'inactive' },
    { id: 3, username: 'Ali', email: 'ali@esprit.tn', status: 'inactive' },
    { id: 4, username: 'Eya', email: 'eya@esprit.tn', status: 'active' },
  ];

  // Récupérer tous les utilisateurs
  findAll(): User[] {
    return this.users;
  }

  // Récupérer les utilisateurs par status
  findByStatus(status: string): User[] {
    return this.users.filter(u => u.status === status);
  }

  // Récupérer un utilisateur par id
  findOne(id: number): User {
    const user = this.users.find(u => u.id === id);
    if (!user) throw new NotFoundException(`User with id ${id} not found`);
    return user;
  }

// Créer un nouvel utilisateur
  create(userData: { username: string; email: string; status?: string }): User {
    const newUser: User = {
      id: this.users.length + 1, // simple auto-increment
      username: userData.username,
      email: userData.email,
      status: userData.status ?? 'active', // valeur par défaut si non fournie
    };
    this.users.push(newUser);
    return newUser;
  }


update(id: number, userData: any) {
    const userIndex = this.users.findIndex(u => u.id === id);
    if (userIndex === -1) return { error: 'User not found' };
    this.users[userIndex] = { ...this.users[userIndex], ...userData };
    return this.users[userIndex];
  }


remove(id: number): User | { error: string } {
    const index = this.users.findIndex(u => u.id === id);
    if (index === -1) return { error: 'User not found' };
    const deletedUser = this.users.splice(index, 1);
    return deletedUser[0];
  }



}
