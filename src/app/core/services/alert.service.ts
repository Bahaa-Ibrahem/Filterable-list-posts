import { Injectable, inject } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { from } from 'rxjs';
import Swal, { SweetAlertIcon } from 'sweetalert2';

@Injectable({
  providedIn: 'root',
})
export class AlertService {
  private readonly translate = inject(TranslateService);

  private showAlert(icon: SweetAlertIcon, message: string, title?: string, timer = 2000) {
    Swal.fire({
      icon,
      text: this.translate.instant(message),
      confirmButtonText: this.translate.instant('close'),
      ...(title && { title: this.translate.instant(title) }),
      ...(timer && { timer }),
    });
  }

  alert(message: string) {
    this.showAlert('success', message);
  }

  info(message: string) {
    this.showAlert('info', message);
  }

  warning(message: string) {
    this.showAlert('warning', message);
  }

  confirm(message: string, title = this.translate.instant('message.confirm')) {
    return from(
      Swal.fire({
        icon: 'warning',
        title: this.translate.instant(title),
        text: this.translate.instant(message),
        showDenyButton: false,
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: this.translate.instant('yes'),
        cancelButtonText: this.translate.instant('close'),
      })
    );
  }

  error(message: string, title = this.translate.instant('message.error')) {
    this.showAlert('error', message, title, 0);
  }
}
