import { TestBed } from '@angular/core/testing';
import { LoaderService } from './loader.service';

describe('LoaderService', () => {
  let service: LoaderService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(LoaderService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should initialize isLoading$ as false', (done) => {
    service.isLoading$.subscribe((val) => {
      expect(val).toBeFalse();
      done();
    });
  });

  it('should initialize loadingMap as empty', () => {
    expect(service.loadingMap.size).toBe(0);
  });

  it('should set isLoading$ to true when setLoading(true, url) is called', (done) => {
    service.setLoading(true, '/api/posts');
    service.isLoading$.subscribe((val) => {
      expect(val).toBeTrue();
      done();
    });
  });

  it('should add url to loadingMap when loading is true', () => {
    service.setLoading(true, '/api/posts');
    expect(service.loadingMap.has('/api/posts')).toBeTrue();
  });

  it('should remove url from loadingMap when loading is false', () => {
    service.setLoading(true, '/api/posts');
    service.setLoading(false, '/api/posts');
    expect(service.loadingMap.has('/api/posts')).toBeFalse();
  });

  it('should set isLoading$ to false when all urls are removed', (done) => {
    service.setLoading(true, '/api/posts');
    service.setLoading(true, '/api/comments');
    service.setLoading(false, '/api/posts');
    service.setLoading(false, '/api/comments');
    service.isLoading$.subscribe((val) => {
      expect(val).toBeFalse();
      done();
    });
  });

  it('should keep isLoading$ true when some urls remain in the map', (done) => {
    service.setLoading(true, '/api/posts');
    service.setLoading(true, '/api/comments');
    service.setLoading(false, '/api/posts');
    service.isLoading$.subscribe((val) => {
      expect(val).toBeTrue();
      done();
    });
  });

  it('should throw an error when url is empty', () => {
    expect(() => service.setLoading(true, '')).toThrowError(
      'The request URL must be provided to the LoaderService.setLoading function'
    );
  });

  it('should not remove url from loadingMap if it was not added', () => {
    service.setLoading(false, '/api/unknown');
    expect(service.loadingMap.size).toBe(0);
  });

  it('should handle multiple urls simultaneously', () => {
    service.setLoading(true, '/api/posts');
    service.setLoading(true, '/api/comments');
    service.setLoading(true, '/api/users');
    expect(service.loadingMap.size).toBe(3);
  });
});
