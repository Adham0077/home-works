import { Inject, Injectable } from '@nestjs/common';
import { Pool } from 'pg';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductsService {
  constructor(@Inject('PG') private db: Pool) {}

  async create(createProductDto: CreateProductDto) {
    const { name, price } = createProductDto;
    const res = await this.db.query(
      'INSERT INTO products(name, price) VALUES($1, $2) RETURNING *',
      [name, price],
    );
    return res.rows[0];
  }

  async findAll() {
    const res = await this.db.query('SELECT * FROM products');
    return res.rows;
  }

  async findOne(id: number) {
    const res = await this.db.query('SELECT * FROM products WHERE id=$1', [id]);
    return res.rows[0];
  }

  async update(id: number, updateProductDto: UpdateProductDto) {
    const existing = await this.findOne(id);
    if (!existing) return null;

    const name = updateProductDto.name ?? existing.name;
    const price = updateProductDto.price ?? existing.price;

    const res = await this.db.query(
      'UPDATE products SET name=$1, price=$2 WHERE id=$3 RETURNING *',
      [name, price, id],
    );
    return res.rows[0];
  }

  async delete(id: number) {
    await this.db.query('DELETE FROM products WHERE id=$1', [id]);
    return { message: 'Product deleted' };
  }
}
