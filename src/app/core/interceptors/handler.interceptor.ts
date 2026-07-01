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
          const message = this.extractErrorMessage(error);
          this.alert.error(message);
        }

        return throwError(() => error);
      }),
      finalize(() => this.loader.setLoading(false, request.url))
    );
  }

  private extractErrorMessage(error: HttpErrorResponse): string {
    const serverMessage =
      error.error && typeof error.error === 'object' && error.error.errorMessage
        ? error.error.errorMessage
        : null;

    if (serverMessage) {
      return serverMessage;
    }

    switch (error.status) {
      case 0:
        return '!NETWORK ERROR!';
      case 400:
        return '!BAD REQUEST!';
      case 401:
        return '!UNAUTHORIZED!';
      case 404:
        return '!NOT FOUND!';
      case 500:
      case 502:
      case 503:
        return '!SERVER ERROR!';
      default:
        return '!SYSTEM ERROR!';
    }
  }
}
