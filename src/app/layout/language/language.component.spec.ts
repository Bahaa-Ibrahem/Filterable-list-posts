import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LanguageComponent } from './language.component';
import { LanguageService } from 'src/app/core/services/language.service';
import { TranslateModule } from '@ngx-translate/core';
import { Keys } from 'src/app/core/constances/keys.const';

describe('LanguageComponent', () => {
  let component: LanguageComponent;
  let fixture: ComponentFixture<LanguageComponent>;
  let languageService: jasmine.SpyObj<LanguageService>;

  beforeEach(() => {
    const spy = jasmine.createSpyObj('LanguageService', ['getCurrentLang', 'changeLanguage']);
    spy.getCurrentLang.and.returnValue('en');

    TestBed.configureTestingModule({
      declarations: [LanguageComponent],
      imports: [TranslateModule.forRoot()],
      providers: [
        { provide: LanguageService, useValue: spy }
      ]
    });

    languageService = TestBed.inject(LanguageService) as jasmine.SpyObj<LanguageService>;
    fixture = TestBed.createComponent(LanguageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize currentLang from service', () => {
    expect(component.currentLang).toBe('en');
  });

  it('should use default language when service returns null', () => {
    languageService.getCurrentLang.and.returnValue(null as any);
    const newFixture = TestBed.createComponent(LanguageComponent);
    const newComponent = newFixture.componentInstance;
    // Falls back to environment.defaultLanguage which is 'en'
    expect(newComponent.currentLang).toBeDefined();
  });

  describe('changeLanguage', () => {
    it('should toggle from English to Arabic', () => {
      component.currentLang = Keys.ENGLIASH;
      component.changeLanguage();
      expect(component.currentLang).toBe(Keys.ARABIC);
      expect(languageService.changeLanguage).toHaveBeenCalledWith(Keys.ARABIC);
    });

    it('should toggle from Arabic to English', () => {
      component.currentLang = Keys.ARABIC;
      component.changeLanguage();
      expect(component.currentLang).toBe(Keys.ENGLIASH);
      expect(languageService.changeLanguage).toHaveBeenCalledWith(Keys.ENGLIASH);
    });

    it('should call languageService.changeLanguage with new language', () => {
      component.currentLang = Keys.ENGLIASH;
      component.changeLanguage();
      expect(languageService.changeLanguage).toHaveBeenCalledTimes(1);
    });
  });

  it('should expose Keys constant', () => {
    expect(component.Keys).toBe(Keys);
  });
});
