import { Controller, Post, Body, UseGuards, Request, Get } from '@nestjs/common';
import { AiService } from './ai.service';
import { TasksService } from '../tasks/tasks.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { IsNotEmpty, IsString } from 'class-validator';

class ChatDto {
  @IsNotEmpty()
  @IsString()
  message: string;
}

@Controller('ai')
@UseGuards(JwtAuthGuard)
export class AiController {
  constructor(
    private readonly aiService: AiService,
    private readonly tasksService: TasksService,
  ) {}

  @Get('suggestion')
  async getSuggestion(@Request() req) {
    const tasks = await this.tasksService.findAll(req.user.userId, {});
    const suggestion = await this.aiService.getSuggestion(tasks);
    return { suggestion };
  }

  @Post('chat')
  async chat(@Request() req, @Body() chatDto: ChatDto) {
    const tasks = await this.tasksService.findAll(req.user.userId, {});
    const response = await this.aiService.chatWithAI(chatDto.message, { tasks });
    return { response };
  }
}
