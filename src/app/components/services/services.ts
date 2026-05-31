import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './services.html',
  styleUrl: './services.scss'
})
export class Services {
  services = [
    {
      id: 'defense',
      icon: 'fas fa-fighter-jet',
      title: 'Defense & Railway Contracting',
      description: 'End-to-end project execution, compliance, and vendor solutions for government contracts.'
    },
    {
      id: 'stockmarket',
      icon: 'fas fa-chart-line',
      title: 'Stock Market Partnerships',
      description: 'Investment advisory and partnership services via Sharekhan Securities Ltd for retail and institutional clients.'
    },
    {
      id: 'importexport',
      icon: 'fas fa-globe-americas',
      title: 'Import & Export Solutions',
      description: 'Streamlined international trade, logistics management, and regulatory compliance support.'
    },
    {
      id: 'realestate',
      icon: 'fas fa-home',
      title: 'Real Estate & Home Loans',
      description: 'Land acquisition, sales, and financial services for residential and commercial properties.'
    }
  ];
}
