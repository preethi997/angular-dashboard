import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './notifications.html',
  styleUrl: './notifications.css'
})
export class Notifications {
  notifications = [
    {
      text: 'You fixed a bug.',
      time: 'Just now',
      color: 'blue',
      icon: '🔧'
    },
    {
      text: 'New user registered.',
      time: '59 minutes ago',
      color: 'green',
      icon: '👤'
    },
    {
      text: 'You fixed a bug.',
      time: '12 hours ago',
      color: 'blue',
      icon: '🔧'
    },
    {
      text: 'Andi Lane subscribed to you.',
      time: 'Today, 11:59 AM',
      color: 'purple',
      icon: '📡'
    }
  ];

  activities = [
    {
      text: 'Changed the style.',
      time: 'Just now',
      avatar: '👩‍💼'
    },
    {
      text: 'Released a new version.',
      time: '59 minutes ago',
      avatar: '👨‍💻'
    },
    {
      text: 'Submitted a bug.',
      time: '19 hours ago',
      avatar: '👤'
    },
    {
      text: 'Modified A data in Page X.',
      time: 'Today, 11:59 AM',
      avatar: '👨‍🔧'
    },
    {
      text: 'Deleted a page in Project X.',
      time: 'Feb 2, 2024',
      avatar: '👩‍🦰'
    }
  ];
}
