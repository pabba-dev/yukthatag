import { Component } from '@angular/core';

@Component({
  selector: 'app-features',
  standalone: true,
  imports: [],
  templateUrl: './features.html',
  styleUrl: './features.scss'
})
export class Features {
  features = [
    {
      icon: 'fas fa-layer-group',
      title: 'Multi-Sector Expertise',
      description: 'Extensive experience delivering solutions across defense, railway, finance, real estate, and trade sectors.',
      color: '#1a237e',
      bgColor: 'rgba(26, 35, 126, 0.08)'
    },
    {
      icon: 'fas fa-handshake',
      title: 'Trusted Partnerships',
      description: 'Strategic alliances including Sharekhan and certified government vendors.',
      color: '#2e7d32',
      bgColor: 'rgba(46, 125, 50, 0.08)'
    },
    {
      icon: 'fas fa-award',
      title: 'Operational Excellence',
      description: 'Proven track record of timely, compliant, and efficient project execution.',
      color: '#c62828',
      bgColor: 'rgba(198, 40, 40, 0.08)'
    },
    {
      icon: 'fas fa-chart-pie',
      title: 'Multiple Incomes',
      description: 'Multiple sources of income reducing dependency and ensuring stability.',
      color: '#f57c00',
      bgColor: 'rgba(245, 124, 0, 0.08)'
    },
    {
      icon: 'fas fa-user-tie',
      title: 'Leadership Experience',
      description: '25+ years of industry knowledge and global exposure driving strategic growth.',
      color: '#1a237e',
      bgColor: 'rgba(26, 35, 126, 0.08)'
    }
  ];
}
