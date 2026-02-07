import { Component, inject } from '@angular/core';
import { PanelService } from '../../services/panel.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  panelService = inject(PanelService);

  toggleNotifications() {
    this.panelService.toggleNotifications();
  }
}
