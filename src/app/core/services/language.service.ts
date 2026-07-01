import { Injectable, inject } from '@angular/core';
import { Keys } from '../constances/keys.const';
import { TranslateService } from '@ngx-translate/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private translate = inject(TranslateService);

  getCurrentLang(): string {
    return localStorage.getItem(Keys.LANGUAGE) ?? environment.defaultLanguage;
  }

  changeLanguage(lang: string) {
    localStorage.setItem(Keys.LANGUAGE, lang);
    this.translate.use(lang);

    const htmlEl = document.getElementsByTagName('html')[0];
    htmlEl.setAttribute('dir', lang == Keys.ENGLIASH ? 'ltr' : 'rtl');
    htmlEl.setAttribute('lang', lang);
  }
}
