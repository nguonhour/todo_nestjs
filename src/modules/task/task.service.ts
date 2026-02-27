import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity';
import { User } from '../user/user.entity';

@Injectable()
export class TaskService {
  constructor(
    @InjectRepository(Task)
    private tasksRepo: Repository<Task>,
    @InjectRepository(User)
    private usersRepo: Repository<User>,
  ) {}

  getTask(id: string) {
    console.log(id);
    // return {
    //   name: 'Task 1',
    //   description: 'Description of Task 1',
    //   createdAt: new Date().toISOString(),
    //   completedAt: null,
    //   userId: 1,
    // };
    return this.tasksRepo.findOne({
      where: { id: Number(id) },
      relations: ['user'],
    });
  }
  // createTask(body: any) {
  //   console.log(body);
  //   return {
  //     name: 'Task 1',
  //     description: 'Description of Task 1',
  //     createdAt: new Date().toISOString(),
  //     completedAt: null,
  //     userId: 1,
  //   };
  // }
  async createTask(body: Partial<Task> & { userId?: number }) {
    const task = this.tasksRepo.create(body as Partial<Task>);
    if (body.userId) {
      const user = await this.usersRepo.findOne({ where: { id: body.userId } });
      if (user) task.user = user;
    }
    return this.tasksRepo.save(task);
  }
  // updateTask(id: string, body: any) {
  //   console.log(body);
  //   return {
  //     name: 'Task 1',
  //     description: 'Description of Task 1',
  //     createdAt: new Date().toISOString(),
  //     completedAt: null,
  //     userId: 1,
  //   };
  // }
  async updateTask(id: string, body: Partial<Task>) {
    await this.tasksRepo.update(Number(id), body);
    return this.getTask(id);
  }
  deleteTask(id: string) {
    console.log(id);
    // return { message: 'success' };
    return this.tasksRepo.delete(Number(id));
  }

  findAllTasks() {
    return this.tasksRepo.find({ relations: ['user'] });
  }
}
