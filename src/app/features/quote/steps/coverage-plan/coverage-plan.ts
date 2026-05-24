import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { QuoteService } from '../../../../core/services/quote';
import { AssistantContextService } from '../../../../core/services/assistant-context';
import { CoveragePlan } from '../../../../core/models/quote';

@Component({
  selector: 'app-coverage-plan',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './coverage-plan.html',
  styleUrl: './coverage-plan.scss',
})
export class CoveragePlanComponent implements OnInit {
  /** Available coverage plans */
  readonly plans: CoveragePlan[] = [
    {
      id: 'third-party',
      name: 'Third Party',
      description: 'Covers damage to other vehicles and property. Legally mandatory in India. Does not cover your own vehicle damage.',
      price: 4500,
    },
    {
      id: 'comprehensive',
      name: 'Comprehensive',
      description: 'Covers third-party liability plus damage to your own vehicle from accidents, theft, fire, and natural disasters.',
      price: 12800,
    },
    {
      id: 'zero-dep',
      name: 'Zero Dep Comprehensive',
      description: 'Full comprehensive coverage with zero depreciation. Get 100% claim value without deduction for parts depreciation.',
      price: 18200,
    },
  ];

  selectedPlan: CoveragePlan | null = null;

  constructor(
    private router: Router,
    private quoteService: QuoteService,
    private assistant: AssistantContextService,
  ) {}

  ngOnInit(): void {
    this.assistant.updateContext({ currentStep: 3, stepName: 'Coverage plan' });
    const saved = this.quoteService.getSnapshot().coverage;
    if (saved) {
      this.selectedPlan = this.plans.find(p => p.id === saved.id) ?? null;
    }
  }

  /** Select a coverage plan and notify the assistant */
  selectCoverage(plan: CoveragePlan): void {
    this.selectedPlan = plan;
    this.quoteService.updateCoverage(plan, plan.price);
    this.assistant.addMessage({
      role: 'assistant',
      text: `Great choice! The ${plan.name} plan at ₹${plan.price.toLocaleString('en-IN')}/year is ${plan.id === 'zero-dep' ? 'the most comprehensive protection available' : plan.id === 'comprehensive' ? 'a solid balance of coverage and value' : 'the most affordable option to stay legally covered'}.`,
    });
  }

  /** Navigate to next step */
  next(): void {
    if (!this.selectedPlan) {
      this.assistant.addMessage({
        role: 'alert',
        text: '⚠️ Please select a coverage plan before continuing.',
      });
      return;
    }
    this.router.navigate(['/quote/summary']);
  }

  /** Navigate back */
  back(): void {
    this.router.navigate(['/quote/driver']);
  }
}
