import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Subject } from './entities/subject.entity';
import { CreateSubjectDto } from './dto/create-subject.dto';
import { UpdateSubjectDto } from './dto/update-subject.dto';
import { getSuccessRes } from 'src/utils/getSuccessRes';

@Injectable()
export class SubjectsService {
  constructor(@InjectRepository(Subject) private subjectModel: Repository<Subject>) {}

  async create(createSubjectDto: CreateSubjectDto) {
    const subject = this.subjectModel.create(createSubjectDto);
    await this.subjectModel.save(subject);
    return getSuccessRes(subject, 201);
  }

  async findAll() {
    const subjects = await this.subjectModel.find();
    return getSuccessRes(subjects);
  }

  async findOne(id: number) {
    const subject = await this.subjectModel.findOne({where: {id}});
    if (!subject) {
        throw new NotFoundException('Subject not found');
      }
    return getSuccessRes(subject);
  }

  async update(id: number, updateSubjectDto: UpdateSubjectDto) {
    const subject = await this.subjectModel.findOne({where: {id}});
    if (!subject) {
      throw new NotFoundException('Subject not found');
    }
    await this.subjectModel.update({id}, {...updateSubjectDto});
    const updatedsubject = await this.subjectModel.findOne({where: {id}});
    return getSuccessRes(updatedsubject ?? subject);
  }

  async remove(id: number) {
    const subject = await this.subjectModel.delete({id});
    if (!subject) {
      throw new NotFoundException('Subject not found');
    }
    return getSuccessRes({});
  }
}
