import { ApplicationConfig, InjectionToken } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';

export const REST_URL = new InjectionToken<string>('rest_url');

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    { provide: REST_URL, useValue: 'http://localhost:3500/incidents' }
  ]
};