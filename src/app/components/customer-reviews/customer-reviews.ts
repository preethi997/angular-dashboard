import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-customer-reviews',
    standalone: true,
  imports: [CommonModule],
  templateUrl: './customer-reviews.html',
  styleUrl: './customer-reviews.css',
})
export class CustomerReviews {






  reviews = [
    {
      name: 'Sally D.',
      time: '20m ago',
      rating: 5,
      comment: 'It is over qualified and easy to use, thank you.'
    },
    {
      name: 'Michael K.',
      time: '1 day ago',
      rating: 2,
      comment: 'An improvement is needed asap.'
    },
    {
      name: 'Deniz T.',
      time: '1 day ago',
      rating: 5,
      comment: 'Works well!'
    },
    {
      name: 'Melissa',
      time: '3 day ago',
      rating: 5,
      comment: 'Great service and useful interfaces.'
    }
  ];

}
