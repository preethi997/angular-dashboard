import { Component, AfterViewInit } from '@angular/core';
import Chart from 'chart.js/auto';
import { DashboardData } from '../../../services/dashboard-data';

@Component({
  selector: 'app-line-chart',
  standalone: true,
  templateUrl: './line-chart.html',
  styleUrl: './line-chart.css'
})
export class LineChart implements AfterViewInit {

  chart!: Chart;
  activeTab: 'users' | 'projects' | 'status' = 'projects';

  constructor(private dashboardData: DashboardData) {}

  ngAfterViewInit() {
    this.createChart();
  }

  createChart() {
    const canvas = document.getElementById('lineChart') as HTMLCanvasElement;

    this.chart = new Chart(canvas, {
      type: 'line',
      data: this.getChartData(),
      options: this.getChartOptions()
    });
  }

  switchTab(tab: 'users' | 'projects' | 'status') {
    this.activeTab = tab;
    this.chart.data = this.getChartData();
    this.chart.update();
  }

  getChartData() {
    const dataMap: any = {
      users: {
        thisYear: this.dashboardData.usersThisYear,
        lastYear: this.dashboardData.usersLastYear
      },
      projects: {
        thisYear: this.dashboardData.salesData,
        lastYear: this.dashboardData.lastYearSalesData
      },
      status: {
        thisYear: this.dashboardData.statusThisYear,
        lastYear: this.dashboardData.statusLastYear
      }
    };

    return {
      labels: this.dashboardData.salesLabels,
      datasets: [
        {
          data: dataMap[this.activeTab].thisYear,
          borderColor: '#111',
          borderWidth: 2,
          tension: 0.4,
          pointRadius: 0
        },
        {
          data: dataMap[this.activeTab].lastYear,
          borderColor: '#8bbcff',
          borderDash: [6, 6],
          borderWidth: 2,
          tension: 0.4,
          pointRadius: 0
        }
      ]
    };
  }

  getChartOptions() {
    return {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        x: { grid: { display: false } },
        y: { grid: { color: '#eee' } }
      }
    };
  }
}
