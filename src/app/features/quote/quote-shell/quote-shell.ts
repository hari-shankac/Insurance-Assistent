import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { StepIndicatorComponent } from '../steps/step-indicator/step-indicator';
import { AiAssistantComponent } from '../../../shared/ai-assistant/ai-assistant/ai-assistant';
import { AssistantContextService } from '../../../core/services/assistant-context';

@Component({
  selector: 'app-quote-shell',
  standalone: true,
  imports: [CommonModule, RouterOutlet, StepIndicatorComponent, AiAssistantComponent],
  templateUrl: './quote-shell.html',
  styleUrl: './quote-shell.scss',
})
export class QuoteShell implements OnInit {
  currentStep = 1;
  sidebarOpen = false;

  constructor(private assistant: AssistantContextService) {}

  ngOnInit(): void {
    this.assistant.context.subscribe(ctx => {
      this.currentStep = ctx.currentStep;
    });
  }

  /** Toggle mobile sidebar visibility */
  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }
}
