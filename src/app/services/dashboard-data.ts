import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DashboardData {
  lastYearSalesData = [8000, 12000, 15000, 9000, 11000, 14000, 16000];

usersThisYear = [8000, 12000, 15000, 17000, 21000, 23000];
usersLastYear = [4000, 9000, 13000, 6000, 5000, 11000];

statusThisYear = [5, 10, 15, 12, 18, 20];
statusLastYear = [3, 6, 8, 7, 9, 10];

  // ⭐ Stats Cards Data
 stats = [
  {
    title: 'Total Orders',
    value: '155k',
    change: '+22%',
    period: 'Last 4 Month',
    type: 'up',
    icon: '🛒'
  },
  {
    title: 'Total Sales',
    value: '$13.4k',
    change: '+38%',
    period: 'Last Six Month',
    type: 'up',
    icon: '💰'
  },
  {
    title: 'Total Profit',
    value: '$88.5k',
    change: '-18%',
    type: 'down'
  },
  {
    title: 'Total Growth',
    value: '$27.9k',
    change: '+16%',
    type: 'up'
  }
];


  // ⭐ Line Chart Data
  salesData = [10, 25, 15, 30, 20, 40];
  salesLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

  donutData = [65, 25, 10];

  // ⭐ Activity List
  activities = [
    { text: 'New Order Received', time: '2 min ago' },
    { text: 'User Registered', time: '1 hour ago' },
    { text: 'Payment Completed', time: '3 hours ago' },
    { text: 'New Message from Client', time: 'Yesterday' }
  ];

}
