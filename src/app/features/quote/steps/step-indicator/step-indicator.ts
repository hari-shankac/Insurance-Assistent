import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Step {
  label: string;
  icon: string;
}

@Component({
  selector: 'app-step-indicator',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './step-indicator.html',
  styleUrl: './step-indicator.scss',
})
export class StepIndicatorComponent {
  @Input() currentStep = 1;

  readonly steps: Step[] = [
    { label: 'Vehicle', icon: 'directions_car' },
    { label: 'Driver', icon: 'person' },
    { label: 'Coverage', icon: 'shield' },
    { label: 'Summary', icon: 'fact_check' },
  ];

  /** Check if a step is the currently active step */
  isActive(index: number): boolean {
    return index + 1 === this.currentStep;
  }

  /** Check if a step has been completed */
  isDone(index: number): boolean {
    return index + 1 < this.currentStep;
  }
}
