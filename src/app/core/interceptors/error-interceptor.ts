import { HttpInterceptorFn } from '@angular/common/http';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {

  return next(req).pipe(
    catchError((error) => {

      const message = error.error?.message || 'Error inesperado';

      alert(message); // luego lo mejoramos con toast

      return throwError(() => error);
    })
  );
};