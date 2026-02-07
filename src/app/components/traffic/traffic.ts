import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-traffic',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './traffic.html',
  styleUrl: './traffic.css'
})
export class Traffic {

  trafficList = [
    { name: 'Google', value: 80 },
    { name: 'YouTube', value: 65 },
    { name: 'Instagram', value: 55 },
    { name: 'Pinterest', value: 40 },
    { name: 'Facebook', value: 30 },
    { name: 'Twitter', value: 20 }
  ];

}
