import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'daily-service', pathMatch: 'full' },

  {
    path: 'daily-service',
    loadComponent: () =>
      import('./daily-service-record/daily-service-record.component').then((m: any) => m.DailyServiceRecord ?? m.default)
  },

  {
    path: 'rabies-cases',
    loadComponent: () =>
      import('./rabies-case/rabies-case.component').then((m: any) => m.RabiesCase ?? m.default)
  },

  {
    path: 'water-analysis',
    loadComponent: () =>
      import('./water-analysis/water-analysis.component').then((m: any) => m.WaterAnalysis ?? m.default)
  }
];
