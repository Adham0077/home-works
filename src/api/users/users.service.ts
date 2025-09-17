import { Inject, Injectable } from '@nestjs/common';
import { Pool } from 'pg';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(@Inject('PG') private db: Pool) {}

  async create(createUserDto: CreateUserDto) {
    const { name, email } = createUserDto;
    const res = await this.db.query(
      'INSERT INTO users(name, email) VALUES($1, $2) RETURNING *',
      [name, email],
    );
    return res.rows[0];
  }

  async findAll() {
    const res = await this.db.query('SELECT * FROM users');
    return res.rows;
  }

  async findOne(id: number) {
    const res = await this.db.query('SELECT * FROM users WHERE id=$1', [id]);
    return res.rows[0];
  }

  async update(id: number, updateUserDto: UpdateUserDto) {
    const existing = await this.findOne(id);
    if (!existing) return null;

    const name = updateUserDto.name ?? existing.name;
    const email = updateUserDto.email ?? existing.email;

    const res = await this.db.query(
      'UPDATE users SET name=$1, email=$2 WHERE id=$3 RETURNING *',
      [name, email, id],
    );
    return res.rows[0];
  }

  async delete(id: number) {
    await this.db.query('DELETE FROM users WHERE id=$1', [id]);
    return { message: 'User deleted' };
  }
}
