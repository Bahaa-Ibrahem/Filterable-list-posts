import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, finalize } from 'rxjs/operators';
import { LoaderService } from '../services/loader.service';
import { AlertService } from '../services/alert.service';

const STATUS_MESSAGES: Record<number, string> = {
  400: '!BAD REQUEST!',
  401: '!Technical Error!',
  404: '!METHOD NOT FOUND!',
  500: '!Technical Error!',
  502: '!Technical Error!',
  503: '!Technical Error!',
};

const DEFAULT_ERROR_MESSAGE = '!SYSTEM ERROR!';

@Injectable({
  providedIn: 'root',
})
export class TokenInterceptor implements HttpInterceptor {
  private readonly loader = inject(LoaderService);
  private readonly alert = inject(AlertService);

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    this.loader.setLoading(true, request.url);
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        if (error instanceof HttpErrorResponse) {
          const fallback = STATUS_MESSAGES[error.status] ?? DEFAULT_ERROR_MESSAGE;
          const message = error.error?.errorMessage ?? fallback;
          this.alert.error(message);
        }
        return throwError(() => error);
      }),
      finalize(() => this.loader.setLoading(false, request.url))
    );
  }
}
