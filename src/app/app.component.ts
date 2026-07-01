import { Component, HostListener, OnInit } from '@angular/core';
import { LanguageService } from './core/services/language.service';
import { LoaderService } from './core/services/loader.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  @HostListener('window:offline')
  onOffline() {
    this.onlineStatus = 'Offline';
  }

  @HostListener('window:online')
  onOnline() {
    this.onlineStatus = 'Online';
  }

  onlineStatus: string;
  currentLang!: string;

  constructor(private langService: LanguageService, public loader: LoaderService) {
    this.onlineStatus = navigator.onLine ? 'Online' : 'Offline';
  }

  ngOnInit(): void {
    this.currentLang = this.langService.getCurrentLang();
    this.langService.changeLanguage(this.currentLang);
  }
}
