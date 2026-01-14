import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class AiService {
  private readonly apiKey = process.env.ZHIPU_API_KEY;
  private readonly apiUrl = 'https://open.bigmodel.cn/api/paas/v4/chat/completions';

  async getSuggestion(tasks: any[]): Promise<string> {
    if (!this.apiKey) {
      // 如果没有配置API Key，返回模拟建议
      return this.getMockSuggestion(tasks);
    }

    try {
      const tasksInfo = tasks.map(t => 
        `- ${t.title} (重要性:${t.importance}, 紧急性:${t.urgency}, ${t.completed ? '已完成' : '未完成'})`
      ).join('\n');

      const prompt = `作为一个智能任务管理助手，请分析以下任务列表，给出3-5条具体的建议：

${tasksInfo}

请提供：
1. 优先级建议
2. 时间管理建议
3. 任务优化建议

要求简洁明了，每条建议不超过30字。`;

      const response = await axios.post(
        this.apiUrl,
        {
          model: 'glm-4',
          messages: [
            {
              role: 'user',
              content: prompt,
            },
          ],
          temperature: 0.7,
          max_tokens: 500,
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json',
          },
          timeout: 10000,
        }
      );

      return response.data.choices[0].message.content;
    } catch (error) {
      console.error('AI建议生成失败:', error.message);
      return this.getMockSuggestion(tasks);
    }
  }

  private getMockSuggestion(tasks: any[]): string {
    const pendingTasks = tasks.filter(t => !t.completed);
    const highPriorityTasks = tasks.filter(t => t.importance === 'A' && t.urgency <= 2);
    
    const suggestions = [];
    
    if (highPriorityTasks.length > 0) {
      suggestions.push('🔴 优先处理重要且紧急的任务');
    }
    
    if (pendingTasks.length > 5) {
      suggestions.push('📊 任务较多，建议分批处理');
    }
    
    if (tasks.filter(t => !t.dueDate).length > 0) {
      suggestions.push('⏰ 建议为任务设置截止日期');
    }
    
    suggestions.push('✅ 完成小任务能快速获得成就感');
    suggestions.push('🎯 使用四象限法则管理任务优先级');
    
    return suggestions.join('\n');
  }

  async chatWithAI(message: string, context?: any): Promise<string> {
    if (!this.apiKey) {
      return '抱歉，AI服务暂未配置。请在环境变量中设置 ZHIPU_API_KEY。';
    }

    try {
      const response = await axios.post(
        this.apiUrl,
        {
          model: 'glm-4',
          messages: [
            {
              role: 'user',
              content: message,
            },
          ],
          temperature: 0.7,
          max_tokens: 300,
        },
        {
          headers: {
            'Authorization': `Bearer ${this.apiKey}`,
            'Content-Type': 'application/json',
          },
          timeout: 10000,
        }
      );

      return response.data.choices[0].message.content;
    } catch (error) {
      console.error('AI对话失败:', error.message);
      return '抱歉，AI服务暂时不可用，请稍后再试。';
    }
  }
}
