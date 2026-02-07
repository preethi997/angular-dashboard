import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class Sidebar {
  expandedItems: { [key: string]: boolean } = {
    'user-profile': false
  };

  toggleExpand(item: string) {
    this.expandedItems[item] = !this.expandedItems[item];
  }
}
