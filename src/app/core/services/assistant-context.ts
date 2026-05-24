import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { FIELD_ERROR_MESSAGES } from '../../features/quote/validators/insurance.validators';
import { FieldValidationEvent } from '../models/quote';
export interface AssistantMessage {
  role: 'assistant' | 'user' | 'alert';
  text: string;
  timestamp: Date;
}

export interface FormContext {
  currentStep: number;
  stepName: string;
  activeField?: string;
  formValues?: Record<string, any>;
}

@Injectable({ providedIn: 'root' })
export class AssistantContextService {
  private messages$ = new BehaviorSubject<AssistantMessage[]>([]);
  private context$ = new BehaviorSubject<FormContext>({ currentStep: 1, stepName: 'Vehicle details' });

  messages = this.messages$.asObservable();
  context = this.context$.asObservable();

  private lastAlertField = new Map<string, number>();

  updateContext(ctx: Partial<FormContext>) {
    this.context$.next({ ...this.context$.getValue(), ...ctx });
  }

  addMessage(msg: Omit<AssistantMessage, 'timestamp'>) {
    const current = this.messages$.getValue();
    this.messages$.next([...current, { ...msg, timestamp: new Date() }]);
  }

  // Called by form fields on every value change
  onFieldValidation(event: FieldValidationEvent) {
    if (event.isValid) return;
    if (!event.value || event.value.length < 2) return;

    // Throttle — don't spam same field within 3 seconds
    const lastTime = this.lastAlertField.get(event.fieldName) ?? 0;
    if (Date.now() - lastTime < 3000) return;
    this.lastAlertField.set(event.fieldName, Date.now());

    const errorKey = this.getFirstErrorKey(event);
    const message = FIELD_ERROR_MESSAGES[errorKey] ?? 'Please check this field.';

    this.addMessage({
      role: 'alert',
      text: `⚠️ ${this.getFieldLabel(event.fieldName)}: ${message}`,
    });
  }

  getSystemPrompt(): string {
    const ctx = this.context$.getValue();
    return `You are a helpful assistant embedded in a car insurance quote form.
Current step: ${ctx.stepName} (step ${ctx.currentStep} of 4)
Active field: ${ctx.activeField ?? 'none'}
Your job: help users understand what to enter, explain insurance terms, and clarify validation errors.
Keep answers short, friendly, and practical. Do not mention that you are an AI.`;
  }

  private getFirstErrorKey(event: FieldValidationEvent): string {
    if (event.errors) {
      const keys = Object.keys(event.errors);
      if (keys.length > 0) {
        // Provide a custom error key for fullName pattern failures
        if (keys[0] === 'pattern' && event.fieldName === 'fullName') {
          return 'invalidFullName';
        }
        return keys[0];
      }
    }
    
    // Fallback if no errors object provided
    const typeErrors: Record<string, string> = {
      age: 'min',
      year: 'invalidYear',
      registrationNumber: 'invalidReg',
      mobile: 'invalidMobile',
      licenceNumber: 'invalidDL',
    };
    return typeErrors[event.fieldName] ?? 'pattern';
  }

  private getFieldLabel(field: string): string {
    const labels: Record<string, string> = {
      age: 'Age', year: 'Year of manufacture',
      registrationNumber: 'Registration number',
      mobile: 'Mobile number', licenceNumber: 'Driving licence',
      marketValue: 'Market value',
    };
    if (labels[field]) {
      return labels[field];
    }
    // Convert camelCase to Title Case (e.g. "drivingExperience" -> "Driving Experience")
    const result = field.replace(/([A-Z])/g, ' $1');
    return result.charAt(0).toUpperCase() + result.slice(1);
  }
}