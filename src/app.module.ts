import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UniversityModule } from './university/university.module';
import { GroupModule } from './groupe/groupe.module';
import { StudentModule } from './student/student.module';
import { University } from './university/entities/university.entity';
import { Group } from './groupe/entities/groupe.entity';
import { Student } from './student/entities/student.entity';
import { Subject } from './subject/entities/subject.entity';
import { SubjectsModule } from './subject/subjects.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: '.env',
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: String(process.env.DB_URI),
      synchronize: true,
      autoLoadEntities: true,
      entities: [University, Group, Student, Subject],
    }),
    UniversityModule,
    GroupModule,
    StudentModule,
    SubjectsModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}