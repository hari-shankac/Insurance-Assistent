import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { QuoteService } from '../../../../core/services/quote';
import { AssistantContextService } from '../../../../core/services/assistant-context';
import { FieldValidationEvent } from '../../../../core/models/quote';
import {
  indianRegistrationValidator,
  manufacturingYearValidator,
} from '../../validators/insurance.validators';

@Component({
  selector: 'app-vehicle-details',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './vehicle-details.html',
  styleUrl: './vehicle-details.scss',
})
export class VehicleDetails implements OnInit, OnDestroy {
  form!: FormGroup;
  private subs = new Subscription();

  /** Available car makes for the dropdown */
  readonly makes: string[] = [
    'Maruti Suzuki', 'Hyundai', 'Tata', 'Mahindra', 'Kia',
    'Toyota', 'Honda', 'MG', 'Skoda', 'Volkswagen',
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private quoteService: QuoteService,
    private assistant: AssistantContextService,
  ) {}

  ngOnInit(): void {
    this.assistant.updateContext({ currentStep: 1, stepName: 'Vehicle details' });

    const saved = this.quoteService.getSnapshot().vehicle;

    this.form = this.fb.group({
      make: [saved?.make ?? '', [Validators.required]],
      model: [saved?.model ?? '', [Validators.required, Validators.minLength(2)]],
      year: [saved?.year ?? '', [Validators.required, manufacturingYearValidator]],
      registrationNumber: [saved?.registrationNumber ?? '', [Validators.required, indianRegistrationValidator]],
      marketValue: [saved?.marketValue ?? '', [Validators.required, Validators.min(50000), Validators.max(10000000)]],
    }, { updateOn: 'blur' });

    // Wire each field's valueChanges to assistant validation
    Object.keys(this.form.controls).forEach(key => {
      const ctrl = this.form.get(key);
      if (ctrl) {
        this.subs.add(
          ctrl.valueChanges.subscribe(value => {
            const event: FieldValidationEvent = {
              fieldName: key,
              value: String(value ?? ''),
              isValid: ctrl.valid,
              errors: ctrl.errors,
            };
            this.assistant.onFieldValidation(event);
          })
        );
      }
    });
  }

  /** Notify assistant which field the user is currently editing */
  onFieldFocus(fieldName: string): void {
    this.assistant.updateContext({ activeField: fieldName });
  }

  /** Save and navigate to next step */
  next(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.assistant.addMessage({
        role: 'alert',
        text: '⚠️ Please fix all highlighted errors before continuing.',
      });
      return;
    }
    this.quoteService.updateVehicle(this.form.value);
    this.router.navigate(['/quote/driver']);
  }

  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
}
