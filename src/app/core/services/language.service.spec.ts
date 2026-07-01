import { TestBed } from '@angular/core/testing';
import { LanguageService } from './language.service';
import { TranslateService, TranslateModule } from '@ngx-translate/core';
import { Keys } from '../constances/keys.const';

describe('LanguageService', () => {
  let service: LanguageService;
  let translateService: TranslateService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TranslateModule.forRoot()],
      providers: [LanguageService]
    });
    service = TestBed.inject(LanguageService);
    translateService = TestBed.inject(TranslateService);
    localStorage.clear();
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getCurrentLang', () => {
    it('should return null when no language is set', () => {
      expect(service.getCurrentLang()).toBeNull();
    });

    it('should return the stored language', () => {
      localStorage.setItem(Keys.LANGUAGE, 'ar');
      expect(service.getCurrentLang()).toBe('ar');
    });

    it('should return English when set', () => {
      localStorage.setItem(Keys.LANGUAGE, 'en');
      expect(service.getCurrentLang()).toBe('en');
    });
  });

  describe('changeLanguage', () => {
    it('should store the language in localStorage', () => {
      service.changeLanguage('ar');
      expect(localStorage.getItem(Keys.LANGUAGE)).toBe('ar');
    });

    it('should call translate.use with the language', () => {
      spyOn(translateService, 'use');
      service.changeLanguage('en');
      expect(translateService.use).toHaveBeenCalledWith('en');
    });

    it('should set dir to ltr for English', () => {
      service.changeLanguage('en');
      const htmlEl = document.getElementsByTagName('html')[0];
      expect(htmlEl.getAttribute('dir')).toBe('ltr');
    });

    it('should set dir to rtl for Arabic', () => {
      service.changeLanguage('ar');
      const htmlEl = document.getElementsByTagName('html')[0];
      expect(htmlEl.getAttribute('dir')).toBe('rtl');
    });

    it('should set lang attribute on html element', () => {
      service.changeLanguage('ar');
      const htmlEl = document.getElementsByTagName('html')[0];
      expect(htmlEl.getAttribute('lang')).toBe('ar');
    });

    it('should update localStorage when language changes', () => {
      service.changeLanguage('en');
      expect(localStorage.getItem(Keys.LANGUAGE)).toBe('en');
      service.changeLanguage('ar');
      expect(localStorage.getItem(Keys.LANGUAGE)).toBe('ar');
    });
  });
});
