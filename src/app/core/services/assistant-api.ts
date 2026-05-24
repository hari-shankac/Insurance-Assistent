import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AssistantContextService, AssistantMessage } from './assistant-context';
import { firstValueFrom } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AssistantApiService {
  private apiUrl = '/api/insurance-assistant/chat';

  constructor(
    private http: HttpClient,
    private ctx: AssistantContextService
  ) {}

  async chat(history: AssistantMessage[], userMessage: string): Promise<string> {
    const payload = {
      systemPrompt: this.ctx.getSystemPrompt(),
      messages: history
        .filter(m => m.role !== 'alert')   // don't send alerts to Claude
        .map(m => ({ role: m.role === 'assistant' ? 'assistant' : 'user', content: m.text })),
      userMessage,
    };
    debugger
    const res = await firstValueFrom(
      this.http.post<{ reply: string }>(this.apiUrl, payload)
    );
    return res.reply;
  }
}