import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
  importProvidersFrom,
} from '@angular/core';

import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { OAuthModule } from 'angular-oauth2-oidc';
import { authInterceptor } from './Core/auth.interceptor';
import {
  provideClientHydration,
  withEventReplay
} from '@angular/platform-browser';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),

    provideRouter(routes),

    //  HttpClient + Interceptor (CHỈ 1 LẦN)
    provideHttpClient(
      withInterceptors([authInterceptor])
    ),

    //  OAuth2
    importProvidersFrom(
      OAuthModule.forRoot()
    ),

    provideClientHydration(withEventReplay()),
  ]
};
