import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './core/interceptors/auth-interceptor';
import { errorInterceptor } from './core/interceptors/error-interceptor';

import { provideRouter } from '@angular/router'; // 👈 IMPORTANTE
import { routes } from './app.routes'; // 👈 IMPORTANTE

export const appConfig = {
  providers: [
    provideHttpClient(
      withInterceptors([authInterceptor, errorInterceptor])
    ),
    provideRouter(routes) // 🔥 ESTO SOLUCIONA TODO
  ]
};