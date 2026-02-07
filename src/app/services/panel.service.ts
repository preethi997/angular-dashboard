import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PanelService {
  showNotifications = signal(false);

  toggleNotifications() {
    this.showNotifications.update(val => !val);
  }
}
