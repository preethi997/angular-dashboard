import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class ProductsComponent {

  products = [
    {
      name: 'ByeWind',
      date: 'Jun 24, 2022',
      amount: '$942.00',
      status: 'In Progress',
      avatar: '👨‍💼'
    },
    {
      name: 'Natali Craig',
      date: 'Mar 10, 2022',
      amount: '$881.00',
      status: 'Complete',
      avatar: '👩‍🦰'
    },
    {
      name: 'Drew Cano',
      date: 'Nov 10, 2022',
      amount: '$409.00',
      status: 'Pending',
      avatar: '👨‍🎨'
    },
    {
      name: 'Orlando Diggs',
      date: 'Dec 20, 2022',
      amount: '$953.00',
      status: 'Approved',
      avatar: '👨‍🔬'
    },
     {
      name: 'Natali Craig',
      date: 'Mar 10, 2022',
      amount: '$881.00',
      status: 'Complete',
      avatar: '👩‍🦰'
    },
     {
      name: 'Natali Craig',
      date: 'Mar 10, 2022',
      amount: '$881.00',
      status: 'Complete',
      avatar: '👩‍🦰'
    },
     {
      name: 'Natali Craig',
      date: 'Mar 10, 2022',
      amount: '$881.00',
      status: 'Complete',
      avatar: '👩‍🦰'
    },
     {
      name: 'Natali Craig',
      date: 'Mar 10, 2022',
      amount: '$881.00',
      status: 'Complete',
      avatar: '👩‍🦰'
    },
     {
      name: 'Natali Craig',
      date: 'Mar 10, 2022',
      amount: '$881.00',
      status: 'Complete',
      avatar: '👩‍🦰'
    },
    {
      name: 'Andi Lane',
      date: 'Jul 25, 2022',
      amount: '$907.00',
      status: 'Rejected',
      avatar: '👩‍💻'
    }
  ];

  getStatusClass(status: string) {
    return status.toLowerCase().replace(' ', '-');
  }
}
