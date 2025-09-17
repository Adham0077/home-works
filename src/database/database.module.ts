import { Module, Global } from '@nestjs/common';
import { Pool } from 'pg';
import { DatabaseService } from './database.service';

const dbProvider = {
  provide: 'PG',
  useFactory: async () => {
    const pool = new Pool({
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT),
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    });
    return pool;
  },
};

@Global()
@Module({
  providers: [dbProvider, DatabaseService],
  exports: [dbProvider],
})
export class DatabaseModule {}
