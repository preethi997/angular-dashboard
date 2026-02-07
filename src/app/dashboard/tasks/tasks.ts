import { Component } from '@angular/core';


import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css'
})
export class TasksComponent {

  tasks = [
    { title: 'iOS App home page', due: 'Due on 21 Aug, 2019' },
    { title: 'Write a release note for Shreyu', due: 'Due on 22 Aug, 2019' },
    { title: 'Invite Greva to a project shreyu admin', due: 'Due on 21 Aug, 2019' },
    { title: 'Enable analytics tracking for main website', due: 'Due on 20 Aug, 2019' },
    { title: 'Invite user to a project', due: 'Due on 18 Aug, 2019' },
     { title: 'Enable analytics tracking for main website', due: 'Due on 20 Aug, 2019' },
    { title: 'Invite user to a project', due: 'Due on 18 Aug, 2019' },
     { title: 'Enable analytics tracking for main website', due: 'Due on 20 Aug, 2019' },
    { title: 'Invite user to a project', due: 'Due on 18 Aug, 2019' },
    { title: 'Invite user to a project', due: 'Due on 18 Aug, 2019' }

  ];

}
