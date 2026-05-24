import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'quote/vehicle',
    pathMatch: 'full',
  },
  {
    path: 'quote',
    loadComponent: () =>
      import('./features/quote/quote-shell/quote-shell').then(m => m.QuoteShell),
    children: [
      { path: '', redirectTo: 'vehicle', pathMatch: 'full' },
      {
        path: 'vehicle',
        loadComponent: () =>
          import('./features/quote/steps/vehicle-details/vehicle-details').then(m => m.VehicleDetails),
      },
      {
        path: 'driver',
        loadComponent: () =>
          import('./features/quote/steps/driver-details/driver-details').then(m => m.DriverDetails),
      },
      {
        path: 'coverage',
        loadComponent: () =>
          import('./features/quote/steps/coverage-plan/coverage-plan').then(m => m.CoveragePlanComponent),
      },
      {
        path: 'summary',
        loadComponent: () =>
          import('./features/quote/steps/quote-summary/quote-summary').then(m => m.QuoteSummaryComponent),
      },
    ],
  },
];
