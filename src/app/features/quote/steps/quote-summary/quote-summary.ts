import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { QuoteService } from '../../../../core/services/quote';
import { AssistantContextService } from '../../../../core/services/assistant-context';
import { QuoteFormData } from '../../../../core/models/quote';

@Component({
  selector: 'app-quote-summary',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './quote-summary.html',
  styleUrl: './quote-summary.scss',
})
export class QuoteSummaryComponent implements OnInit {
  quote!: QuoteFormData;
  submitted = false;
  submitting = false;
  quoteReference = '';

  constructor(
    private router: Router,
    private quoteService: QuoteService,
    private assistant: AssistantContextService,
  ) {}

  ngOnInit(): void {
    this.assistant.updateContext({ currentStep: 4, stepName: 'Quote summary' });
    this.quote = this.quoteService.getSnapshot();
  }

  /** Navigate back to a specific step for editing */
  editStep(step: number): void {
    const routes: Record<number, string> = {
      1: '/quote/vehicle',
      2: '/quote/driver',
      3: '/quote/coverage',
    };
    const route = routes[step];
    if (route) {
      this.router.navigate([route]);
    }
  }

  /** Submit the final quote — saves to localStorage (no backend) */
  submitQuote(): void {
    this.submitting = true;

    try {
      // Generate a unique quote reference
      const quoteId = 'QT-' + Date.now().toString(36).toUpperCase() + '-' +
        Math.random().toString(36).substring(2, 6).toUpperCase();
      const timestamp = new Date().toISOString();

      const submission = {
        quoteId,
        timestamp,
        vehicle: this.quote.vehicle,
        driver: this.quote.driver,
        coverage: this.quote.coverage,
        totalPremium: this.quote.totalPremium,
      };

      // Save to localStorage
      const existing = JSON.parse(localStorage.getItem('insurance_quotes') ?? '[]') as unknown[];
      existing.push(submission);
      localStorage.setItem('insurance_quotes', JSON.stringify(existing));

      this.quoteReference = quoteId;
      this.submitted = true;

      this.assistant.addMessage({
        role: 'assistant',
        text: `🎉 Your quote has been submitted successfully! Reference: ${quoteId}. We'll get back to you shortly.`,
      });
    } catch {
      this.assistant.addMessage({
        role: 'alert',
        text: '⚠️ There was an error submitting your quote. Please try again.',
      });
    } finally {
      this.submitting = false;
    }
  }

  /** Start a new quote */
  newQuote(): void {
    this.quoteService.reset();
    this.router.navigate(['/quote/vehicle']);
  }
}
