import { Component } from '@angular/core';
import { Keys } from 'src/app/core/constances/keys.const';
import { LanguageService } from 'src/app/core/services/language.service';

@Component({
  selector: 'language',
  templateUrl: './language.component.html',
  styleUrls: ['./language.component.scss']
})
export class LanguageComponent {
  Keys = Keys;
  currentLang: string;

  constructor(private langService: LanguageService) {
    this.currentLang = langService.getCurrentLang();
  }

  changeLanguage() {
    this.currentLang = this.currentLang === Keys.ENGLIASH ? Keys.ARABIC : Keys.ENGLIASH;
    this.langService.changeLanguage(this.currentLang);
  }
}
