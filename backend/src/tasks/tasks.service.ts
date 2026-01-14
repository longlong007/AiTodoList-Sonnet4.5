import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task, Importance } from './task.entity';
import { CreateTaskDto, UpdateTaskDto, QueryTaskDto } from './dto/task.dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private tasksRepository: Repository<Task>,
  ) {}

  async create(userId: string, createTaskDto: CreateTaskDto): Promise<Task> {
    const task = this.tasksRepository.create({
      ...createTaskDto,
      userId,
    });
    return this.tasksRepository.save(task);
  }

  async findAll(userId: string, query: QueryTaskDto): Promise<Task[]> {
    const queryBuilder = this.tasksRepository
      .createQueryBuilder('task')
      .where('task.userId = :userId', { userId });

    if (query.completed !== undefined) {
      queryBuilder.andWhere('task.completed = :completed', { completed: query.completed });
    }

    if (query.importance) {
      queryBuilder.andWhere('task.importance = :importance', { importance: query.importance });
    }

    // 排序：按重要性和紧急性
    if (query.sortBy === 'priority') {
      // 重要性：A>B>C>D，紧急性：1>2>3>4
      queryBuilder
        .orderBy('task.importance', 'ASC')
        .addOrderBy('task.urgency', 'ASC');
    } else if (query.sortBy === 'dueDate') {
      queryBuilder.orderBy('task.dueDate', 'ASC', 'NULLS LAST');
    } else {
      queryBuilder.orderBy('task.createdAt', 'DESC');
    }

    return queryBuilder.getMany();
  }

  async findOne(id: string, userId: string): Promise<Task> {
    return this.tasksRepository.findOne({
      where: { id, userId },
    });
  }

  async update(id: string, userId: string, updateTaskDto: UpdateTaskDto): Promise<Task> {
    await this.tasksRepository.update(
      { id, userId },
      updateTaskDto,
    );
    return this.findOne(id, userId);
  }

  async remove(id: string, userId: string): Promise<void> {
    await this.tasksRepository.delete({ id, userId });
  }

  async getStatistics(userId: string) {
    const tasks = await this.tasksRepository.find({ where: { userId } });
    
    return {
      total: tasks.length,
      completed: tasks.filter(t => t.completed).length,
      pending: tasks.filter(t => !t.completed).length,
      byImportance: {
        A: tasks.filter(t => t.importance === Importance.A).length,
        B: tasks.filter(t => t.importance === Importance.B).length,
        C: tasks.filter(t => t.importance === Importance.C).length,
        D: tasks.filter(t => t.importance === Importance.D).length,
      },
    };
  }
}
