import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { QuoteFormData, VehicleDetails, DriverDetails, CoveragePlan } from '../models/quote';

const INITIAL_QUOTE: QuoteFormData = {
  vehicle: null,
  driver: null,
  coverage: null,
  totalPremium: 0,
};

@Injectable({ providedIn: 'root' })
export class QuoteService {
  private quote$ = new BehaviorSubject<QuoteFormData>(INITIAL_QUOTE);

  /** Returns an observable of the current quote data */
  getQuote(): Observable<QuoteFormData> {
    return this.quote$.asObservable();
  }

  /** Returns a synchronous snapshot of current quote data */
  getSnapshot(): QuoteFormData {
    return this.quote$.getValue();
  }

  /** Updates vehicle details in the quote */
  updateVehicle(vehicle: VehicleDetails): void {
    const current = this.quote$.getValue();
    this.quote$.next({ ...current, vehicle });
  }

  /** Updates driver details in the quote */
  updateDriver(driver: DriverDetails): void {
    const current = this.quote$.getValue();
    this.quote$.next({ ...current, driver });
  }

  /** Updates coverage plan and total premium */
  updateCoverage(plan: CoveragePlan, price: number): void {
    const current = this.quote$.getValue();
    this.quote$.next({ ...current, coverage: plan, totalPremium: price });
  }

  /** Resets all quote data to initial state */
  reset(): void {
    this.quote$.next({ ...INITIAL_QUOTE });
  }
}
