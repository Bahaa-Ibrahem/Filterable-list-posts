import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { HTTP_INTERCEPTORS, HttpClient, HttpErrorResponse } from '@angular/common/http';
import { TokenInterceptor } from './handler.interceptor';
import { LoaderService } from '../services/loader.service';
import { AlertService } from '../services/alert.service';
import { TranslateModule } from '@ngx-translate/core';

describe('TokenInterceptor', () => {
  let httpMock: HttpTestingController;
  let httpClient: HttpClient;
  let loaderService: LoaderService;
  let alertService: AlertService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, TranslateModule.forRoot()],
      providers: [
        LoaderService,
        AlertService,
        {
          provide: HTTP_INTERCEPTORS,
          useClass: TokenInterceptor,
          multi: true
        }
      ]
    });

    httpMock = TestBed.inject(HttpTestingController);
    httpClient = TestBed.inject(HttpClient);
    loaderService = TestBed.inject(LoaderService);
    alertService = TestBed.inject(AlertService);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should set loading to true on request start', () => {
    spyOn(loaderService, 'setLoading').and.callThrough();
    httpClient.get('/api/test').subscribe();

    const req = httpMock.expectOne('/api/test');
    expect(loaderService.setLoading).toHaveBeenCalledWith(true, '/api/test');
    req.flush({});
  });

  it('should set loading to false after request completes', () => {
    spyOn(loaderService, 'setLoading').and.callThrough();
    httpClient.get('/api/test').subscribe();

    const req = httpMock.expectOne('/api/test');
    req.flush({});

    expect(loaderService.setLoading).toHaveBeenCalledWith(false, '/api/test');
  });

  it('should call alert.error on 401 error', () => {
    spyOn(alertService, 'error');
    httpClient.get('/api/test').subscribe({
      error: () => {}
    });

    const req = httpMock.expectOne('/api/test');
    req.flush({ errorMessage: 'Unauthorized' }, { status: 401, statusText: 'Unauthorized' });

    expect(alertService.error).toHaveBeenCalledWith('Unauthorized');
  });

  it('should call alert.error with technical error on 401 without errorMessage', () => {
    spyOn(alertService, 'error');
    httpClient.get('/api/test').subscribe({
      error: () => {}
    });

    const req = httpMock.expectOne('/api/test');
    req.flush({}, { status: 401, statusText: 'Unauthorized' });

    expect(alertService.error).toHaveBeenCalledWith('!Technical Error!');
  });

  it('should call alert.error on 500 error', () => {
    spyOn(alertService, 'error');
    httpClient.get('/api/test').subscribe({
      error: () => {}
    });

    const req = httpMock.expectOne('/api/test');
    req.flush({ errorMessage: 'Server Error' }, { status: 500, statusText: 'Internal Server Error' });

    expect(alertService.error).toHaveBeenCalledWith('Server Error');
  });

  it('should call alert.error on 502 error', () => {
    spyOn(alertService, 'error');
    httpClient.get('/api/test').subscribe({
      error: () => {}
    });

    const req = httpMock.expectOne('/api/test');
    req.flush(null, { status: 502, statusText: 'Bad Gateway' });

    expect(alertService.error).toHaveBeenCalledWith('!Technical Error!');
  });

  it('should call alert.error on 503 error', () => {
    spyOn(alertService, 'error');
    httpClient.get('/api/test').subscribe({
      error: () => {}
    });

    const req = httpMock.expectOne('/api/test');
    req.flush(null, { status: 503, statusText: 'Service Unavailable' });

    expect(alertService.error).toHaveBeenCalledWith('!Technical Error!');
  });

  it('should call alert.error on 400 error with BAD REQUEST message', () => {
    spyOn(alertService, 'error');
    httpClient.get('/api/test').subscribe({
      error: () => {}
    });

    const req = httpMock.expectOne('/api/test');
    req.flush({}, { status: 400, statusText: 'Bad Request' });

    expect(alertService.error).toHaveBeenCalledWith('!BAD REQUEST!');
  });

  it('should call alert.error on 400 error with custom errorMessage', () => {
    spyOn(alertService, 'error');
    httpClient.get('/api/test').subscribe({
      error: () => {}
    });

    const req = httpMock.expectOne('/api/test');
    req.flush({ errorMessage: 'Validation failed' }, { status: 400, statusText: 'Bad Request' });

    expect(alertService.error).toHaveBeenCalledWith('Validation failed');
  });

  it('should call alert.error on 404 error with NOT FOUND message', () => {
    spyOn(alertService, 'error');
    httpClient.get('/api/test').subscribe({
      error: () => {}
    });

    const req = httpMock.expectOne('/api/test');
    req.flush({}, { status: 404, statusText: 'Not Found' });

    expect(alertService.error).toHaveBeenCalledWith('!METHOD NOT FOUND!');
  });

  it('should call alert.error on unknown error with SYSTEM ERROR message', () => {
    spyOn(alertService, 'error');
    httpClient.get('/api/test').subscribe({
      error: () => {}
    });

    const req = httpMock.expectOne('/api/test');
    req.flush({}, { status: 418, statusText: 'I am a teapot' });

    expect(alertService.error).toHaveBeenCalledWith('!SYSTEM ERROR!');
  });

  it('should set loading to false even when request fails', () => {
    spyOn(loaderService, 'setLoading').and.callThrough();
    httpClient.get('/api/test').subscribe({
      error: () => {}
    });

    const req = httpMock.expectOne('/api/test');
    req.flush(null, { status: 500, statusText: 'Error' });

    expect(loaderService.setLoading).toHaveBeenCalledWith(false, '/api/test');
  });
});
