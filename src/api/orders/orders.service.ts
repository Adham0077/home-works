import { Inject, Injectable } from '@nestjs/common';
import { Pool } from 'pg';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';

@Injectable()
export class OrdersService {
  constructor(@Inject('PG') private db: Pool) {}

  async create(createOrderDto: CreateOrderDto) {
    const { user_id, product_id } = createOrderDto;
    const res = await this.db.query(
      'INSERT INTO orders(user_id, product_id) VALUES($1, $2) RETURNING *',
      [user_id, product_id],
    );
    return res.rows[0];
  }

  async findAll() {
    const res = await this.db.query(
      `SELECT o.id, u.name as user_name, p.name as product_name, p.price
       FROM orders o
       JOIN users u ON o.user_id = u.id
       JOIN products p ON o.product_id = p.id`,
    );
    return res.rows;
  }

  async findOne(id: number) {
    const res = await this.db.query('SELECT * FROM orders WHERE id=$1', [id]);
    return res.rows[0];
  }

  async update(id: number, updateOrderDto: UpdateOrderDto) {
    const existing = await this.findOne(id);
    if (!existing) return null;

    const user_id = updateOrderDto.user_id ?? existing.user_id;
    const product_id = updateOrderDto.product_id ?? existing.product_id;

    const res = await this.db.query(
      'UPDATE orders SET user_id=$1, product_id=$2 WHERE id=$3 RETURNING *',
      [user_id, product_id, id],
    );
    return res.rows[0];
  }

  async delete(id: number) {
    await this.db.query('DELETE FROM orders WHERE id=$1', [id]);
    return { message: 'Order deleted' };
  }
}
