import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Subject, takeUntil } from 'rxjs';

import { indianMobileValidator, drivinglicenceValidator } from '../../validators/insurance.validators';
import { FieldValidationEvent } from '../../../../core/models/quote';
import { QuoteService } from '../../../../core/services/quote';
import { AssistantContextService } from '../../../../core/services/assistant-context';

@Component({
  selector: 'app-driver-details',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './driver-details.html',
  styleUrl: './driver-details.scss',
})
export class DriverDetails implements OnInit, OnDestroy {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private quoteService = inject(QuoteService);
  private assistant = inject(AssistantContextService);
  private destroy$ = new Subject<void>();

  form!: FormGroup;

  ngOnInit(): void {
    this.buildForm();
    this.prepopulate();
    this.wireAssistant();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  /** Navigates to the coverage plan step after saving driver data */
  next(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.quoteService.updateDriver(this.form.getRawValue());
    this.router.navigate(['/quote/coverage']);
  }

  /** Navigates back to the vehicle details step */
  back(): void {
    this.router.navigate(['/quote/vehicle']);
  }

  /** Updates assistant context when a field receives focus */
  onFieldFocus(fieldName: string): void {
    this.assistant.updateContext({ activeField: fieldName });
  }

  // ── Private helpers ──────────────────────────────────────────────

  private buildForm(): void {
    this.form = this.fb.group({
      fullName: ['', [Validators.required, Validators.pattern(/^[a-zA-Z\s]+$/)]],
      age: ['', [Validators.required, Validators.min(18), Validators.max(80)]],
      licenceNumber: ['', [Validators.required, drivinglicenceValidator]],
      drivingExperience: ['', [Validators.required, Validators.min(0), Validators.max(60)]],
      mobile: ['', [Validators.required, indianMobileValidator]],
    }, { updateOn: 'blur' });
  }

  private prepopulate(): void {
    const driver = this.quoteService.getSnapshot().driver;
    if (driver) {
      this.form.patchValue(driver);
    }
  }

  private wireAssistant(): void {
    this.assistant.updateContext({ currentStep: 2, stepName: 'Driver details' });

    // Wire each control's valueChanges to the assistant validation handler
    Object.keys(this.form.controls).forEach((fieldName) => {
      const control = this.form.get(fieldName);
      if (!control) return;

      control.valueChanges.pipe(takeUntil(this.destroy$)).subscribe((value) => {
        const event: FieldValidationEvent = {
          fieldName,
          value: value ?? '',
          isValid: control.valid,
          errors: control.errors,
        };
        this.assistant.onFieldValidation(event);
      });
    });
  }
}
