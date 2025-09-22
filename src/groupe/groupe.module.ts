import { Module } from '@nestjs/common';
import { GroupService } from './groupe.service';
import { GroupController } from './groupe.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Group } from './entities/groupe.entity';
import { University } from 'src/university/entities/university.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Group, University])],
  controllers: [GroupController],
  providers: [GroupService],
})
export class GroupModule {}