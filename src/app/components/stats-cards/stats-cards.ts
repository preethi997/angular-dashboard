import { Component } from '@angular/core';
import { DashboardData } from '../../services/dashboard-data';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-stats-cards',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stats-cards.html',
  styleUrl: './stats-cards.css'
})
export class StatsCards {

  statsList: any[] = [];

  constructor(private dashboardData: DashboardData) {
    this.statsList = this.dashboardData.stats;
  }

}
