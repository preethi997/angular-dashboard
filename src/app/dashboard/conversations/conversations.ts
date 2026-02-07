import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-conversations',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './conversations.html',
  styleUrl: './conversations.css'
})
export class ConversationsComponent {

  chats = [
    { user: 'Geneva', message: 'Hello!', time: '10:00', type: 'left' },
    { user: 'Dominic', message: 'Hi, How are you? What about our next meeting?', time: '10:01', type: 'right' },
    { user: 'Geneva', message: 'Yeah everything is fine', time: '10:01', type: 'left' },
    { user: 'Dominic', message: "Wow that's great", time: '10:02', type: 'right' }
  ];

}
