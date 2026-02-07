import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardData } from '../../services/dashboard-data';

@Component({
  selector: 'app-activity-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './activity-list.html',
  styleUrl: './activity-list.css'
})
export class ActivityList {

  activities: any[] = [];

  constructor(private dashboardData: DashboardData) {
    this.activities = this.dashboardData.activities;
  }

}
