import { Component, AfterViewInit } from '@angular/core';
import Chart from 'chart.js/auto';
import { DashboardData } from '../../../services/dashboard-data';

@Component({
  selector: 'app-donut-chart',
  standalone: true,
  templateUrl: './donut-chart.html',
  styleUrl: './donut-chart.css'
})
export class DonutChart implements AfterViewInit {

  constructor(private dashboardData: DashboardData) {}

  ngAfterViewInit() {
    const canvas = document.getElementById('donutChart') as HTMLCanvasElement;

    new Chart(canvas, {
      type: 'doughnut',
      data: {
        labels: ['Server', 'Hosting', 'Services', 'Others'],
        datasets: [{
          data: this.dashboardData.donutData,
          backgroundColor: [
            '#3399ff',
            '#4cd964',
            '#ff9f43',
            '#e5e5e5'
          ],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '65%',   // ⭐ key for Figma donut
        plugins: {
          legend: {
            display: false
          }
        }
      }
    });
  }
}
