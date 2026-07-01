import { TestBed } from '@angular/core/testing';
import { AlertService } from './alert.service';
import { TranslateService, TranslateModule } from '@ngx-translate/core';
import Swal from 'sweetalert2';

describe('AlertService', () => {
  let service: AlertService;
  let translateService: TranslateService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TranslateModule.forRoot()],
      providers: [AlertService]
    });
    service = TestBed.inject(AlertService);
    translateService = TestBed.inject(TranslateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('alert', () => {
    it('should call Swal.fire with success icon', () => {
      spyOn(Swal, 'fire');
      spyOn(translateService, 'instant').and.callFake((key: string) => key);

      service.alert('success.message');

      expect(Swal.fire).toHaveBeenCalledWith(jasmine.objectContaining({
        icon: 'success',
        text: 'success.message',
        timer: 2000
      }));
    });
  });

  describe('info', () => {
    it('should call Swal.fire with info icon', () => {
      spyOn(Swal, 'fire');
      spyOn(translateService, 'instant').and.callFake((key: string) => key);

      service.info('info.message');

      expect(Swal.fire).toHaveBeenCalledWith(jasmine.objectContaining({
        icon: 'info',
        text: 'info.message',
        timer: 2000
      }));
    });
  });

  describe('warning', () => {
    it('should call Swal.fire with warning icon', () => {
      spyOn(Swal, 'fire');
      spyOn(translateService, 'instant').and.callFake((key: string) => key);

      service.warning('warning.message');

      expect(Swal.fire).toHaveBeenCalledWith(jasmine.objectContaining({
        icon: 'warning',
        text: 'warning.message',
        timer: 2000
      }));
    });
  });

  describe('error', () => {
    it('should call Swal.fire with error icon', () => {
      spyOn(Swal, 'fire');
      spyOn(translateService, 'instant').and.callFake((key: string) => key);

      service.error('error.message');

      expect(Swal.fire).toHaveBeenCalledWith(jasmine.objectContaining({
        icon: 'error',
        text: 'error.message'
      }));
    });

    it('should use default title from translate service', () => {
      spyOn(Swal, 'fire');
      spyOn(translateService, 'instant').and.callFake((key: string) => key);

      service.error('error.message');

      expect(Swal.fire).toHaveBeenCalledWith(jasmine.objectContaining({
        title: 'message.error'
      }));
    });

    it('should use custom title when provided', () => {
      spyOn(Swal, 'fire');
      spyOn(translateService, 'instant').and.callFake((key: string) => key);

      service.error('error.message', 'Custom Title');

      expect(Swal.fire).toHaveBeenCalledWith(jasmine.objectContaining({
        title: 'Custom Title'
      }));
    });
  });

  describe('confirm', () => {
    it('should call Swal.fire with warning icon and cancel button', () => {
      spyOn(Swal, 'fire').and.returnValue(Promise.resolve({ isConfirmed: true, isDenied: false, isDismissed: false, value: true }));
      spyOn(translateService, 'instant').and.callFake((key: string) => key);

      service.confirm('confirm.message');

      expect(Swal.fire).toHaveBeenCalledWith(jasmine.objectContaining({
        icon: 'warning',
        showCancelButton: true,
        showDenyButton: false
      }));
    });

    it('should return an Observable', () => {
      spyOn(Swal, 'fire').and.returnValue(Promise.resolve({ isConfirmed: true, isDenied: false, isDismissed: false, value: true }));
      spyOn(translateService, 'instant').and.callFake((key: string) => key);

      const result = service.confirm('confirm.message');
      expect(result.subscribe).toBeDefined();
    });
  });
});
