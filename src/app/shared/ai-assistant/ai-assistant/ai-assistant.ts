import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AssistantContextService, AssistantMessage } from '../../../core/services/assistant-context';
import { AssistantApiService } from '../../../core/services/assistant-api';

@Component({
  selector: 'app-ai-assistant',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ai-assistant.component.html',
  styleUrl: './ai-assistant.component.scss',
})
export class AiAssistantComponent implements OnInit {
  @ViewChild('msgList') msgList!: ElementRef;

  messages: AssistantMessage[] = [];
  userInput = '';
  isLoading = false;

  quickPrompts: Record<number, string[]> = {
    1: ['What is IDV?', 'How does registration number look?', 'Why market value?'],
    2: ['Age eligibility?', 'Is DL mandatory?', 'New driver — 0 experience?'],
    3: ['What is zero dep?', 'Best plan for new car?', 'Is third party enough?'],
    4: ['Can I edit details?', 'How long for approval?'],
  };

  currentStep = 1;

  constructor(
    private assistant: AssistantContextService,
    private api: AssistantApiService
  ) {}

  ngOnInit() {
    this.assistant.messages.subscribe(msgs => {
      this.messages = msgs;
      setTimeout(() => this.scrollBottom(), 50);
    });
    this.assistant.context.subscribe(ctx => this.currentStep = ctx.currentStep);

    this.assistant.addMessage({
      role: 'assistant',
      text: 'Hi! I\'m your insurance assistant. Fill the form and I\'ll flag any issues instantly. Ask me anything!',
    });
  }

  get currentQuickPrompts(): string[] {
    return this.quickPrompts[this.currentStep] ?? [];
  }

  async sendMessage(text?: string) {
    const msg = text ?? this.userInput.trim();
    if (!msg) return;
    this.userInput = '';

    this.assistant.addMessage({ role: 'user', text: msg });
    this.isLoading = true;

    try {
      const reply = await this.api.chat(this.messages, msg);
      this.assistant.addMessage({ role: 'assistant', text: reply });
    } catch {
      this.assistant.addMessage({ role: 'assistant', text: 'Sorry, I had trouble connecting. Please try again.' });
    } finally {
      this.isLoading = false;
    }
  }

  private scrollBottom() {
    if (this.msgList?.nativeElement) {
      this.msgList.nativeElement.scrollTop = this.msgList.nativeElement.scrollHeight;
    }
  }
}