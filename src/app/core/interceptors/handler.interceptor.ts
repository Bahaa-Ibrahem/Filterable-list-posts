import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError, finalize } from 'rxjs/operators';
import { LoaderService } from '../services/loader.service';
import { AlertService } from '../services/alert.service';

@Injectable({
  providedIn: 'root',
})

export class TokenInterceptor implements HttpInterceptor {
  private readonly loader = inject(LoaderService);
  public readonly alert = inject(AlertService);

  constructor() { }

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    this.loader.setLoading(true, request.url);
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {

        if (error instanceof HttpErrorResponse) {
          if (error.status === 401) {
            this.alert.error('Unauthorized. Please check your credentials.');
          } else if (error.status === 500 || error.status === 502 || error.status === 503) {
            this.alert.error('A server error occurred. Please try again later.');
          } else if (error.status === 400) {
            this.alert.error('The request was invalid. Please check your input.');
          } else if (error.status === 404) {
            this.alert.error('The requested resource was not found.');
          } else {
            this.alert.error('An unexpected error occurred. Please try again.');
          }
        }

        return throwError(() => error);
      }),
      finalize(() => this.loader.setLoading(false, request.url))
    );
  }
}
