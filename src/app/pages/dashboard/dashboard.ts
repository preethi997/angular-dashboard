import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Sidebar } from '../../components/sidebar/sidebar';
import { Header } from '../../components/header/header';
import { StatsCards } from '../../components/stats-cards/stats-cards';
import { LineChart } from '../../components/charts/line-chart/line-chart';
import { DonutChart } from '../../components/charts/donut-chart/donut-chart';
import { ActivityList } from '../../components/activity-list/activity-list';
import { Traffic } from '../../components/traffic/traffic';
import { CustomerReviews } from '../../components/customer-reviews/customer-reviews';
import { TasksComponent } from '../../dashboard/tasks/tasks';
import { ConversationsComponent } from '../../dashboard/conversations/conversations';
import { BestSellingComponent } from '../../dashboard/best-selling/best-selling';
import { ProductsComponent } from '../../components/products/products';
import { Notifications } from '../../dashboard/notifications/notifications';
import { PanelService } from '../../services/panel.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    Sidebar,
    Header,
    StatsCards,
    LineChart,
    DonutChart,
    Traffic,
    CustomerReviews,
    ConversationsComponent,
    BestSellingComponent,
    TasksComponent,
    ProductsComponent,
    Notifications
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  panelService = inject(PanelService);
  
  get showNotifications() {
    return this.panelService.showNotifications();
  }

  toggleNotificationsPanel() {
    this.panelService.toggleNotifications();
  }
}
