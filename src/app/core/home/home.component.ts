import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  stats = [
    { icon: 'bi-lightbulb-fill', value: '150+', label: 'Ideas Submitted' },
    { icon: 'bi-people-fill', value: '500+', label: 'Active Students' },
    { icon: 'bi-check-circle-fill', value: '40+', label: 'Ideas Implemented' }
  ];

  steps = [
    {
      icon: 'bi-pencil-square',
      title: 'Submit Your Idea',
      description: 'Share your suggestion for improving campus life — academics, facilities, events, and more.'
    },
    {
      icon: 'bi-hand-thumbs-up',
      title: 'Community Votes',
      description: 'Students browse and vote on ideas. The best ones rise to the top through community support.'
    },
    {
      icon: 'bi-rocket-takeoff',
      title: 'Action & Impact',
      description: 'Top-voted ideas are reviewed by administration and turned into real campus improvements.'
    }
  ];

  categories = [
    { icon: 'bi-building', name: 'Facilities' },
    { icon: 'bi-book', name: 'Academics' },
    { icon: 'bi-calendar-event', name: 'Events' },
    { icon: 'bi-tree', name: 'Campus Life' },
    { icon: 'bi-laptop', name: 'Technology' },
    { icon: 'bi-heart-pulse', name: 'Wellness' },
    { icon: 'bi-bus-front', name: 'Transport' },
    { icon: 'bi-cup-hot', name: 'Food & Dining' }
  ];
}
