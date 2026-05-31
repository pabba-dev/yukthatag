import { Component } from '@angular/core';

@Component({
  selector: 'app-services-page',
  standalone: true,
  imports: [],
  templateUrl: './services-page.html',
  styleUrl: './services-page.scss'
})
export class ServicesPage {
  servicesList = [
    {
      id: 'defense',
      icon: 'fas fa-fighter-jet',
      title: 'Defense & Railway Contracting',
      tagline: 'Trusted vendor for government contracts',
      colorClass: 'blue-accent',
      description: 'End-to-end project execution, compliance, and vendor solutions for government contracts. We serve as an approved vendor for defense and railway projects across India.',
      items: [
        'Government contract execution',
        'Vendor compliance & certification',
        'Railway infrastructure supplies',
        'Defense equipment procurement',
        'Project management & delivery',
        'GeM Portal participation'
      ]
    },
    {
      id: 'stockmarket',
      icon: 'fas fa-chart-line',
      title: 'Stock Market Partnerships',
      tagline: 'Strategic alliance with Sharekhan Securities Ltd.',
      colorClass: 'green-accent',
      description: 'Investment advisory and partnership services via Sharekhan Securities Ltd for retail and institutional clients. We provide seamless stock market advisory and partnership solutions.',
      items: [
        'Investment advisory services',
        'Brokerage & trading solutions',
        'Portfolio management support',
        'Institutional investor services',
        'Retail investor onboarding',
        'Strategic financial partnerships'
      ]
    },
    {
      id: 'importexport',
      icon: 'fas fa-globe-americas',
      title: 'Import & Export Solutions',
      tagline: 'Streamlined international trade operations',
      colorClass: 'orange-accent',
      description: 'Streamlined international trade, logistics management, and regulatory compliance support. We simplify international trade through end-to-end logistics and efficient supply chain management.',
      items: [
        'International trade facilitation',
        'Logistics & supply chain management',
        'Regulatory compliance support',
        'Customs documentation',
        'Electrical equipment distribution',
        'Global market access'
      ]
    },
    {
      id: 'realestate',
      icon: 'fas fa-home',
      title: 'Real Estate & Home Loans',
      tagline: 'Property solutions & financial services',
      colorClass: 'red-accent',
      description: 'Land acquisition, sales, and financial services for residential and commercial properties. Complete property solutions from identification to financing.',
      items: [
        'Land acquisition & sales',
        'Residential property services',
        'Commercial real estate',
        'Home loan facilitation',
        'Property documentation',
        'Investment advisory for real estate'
      ]
    }
  ];

  revenueStreams = [
    {
      title: 'Contract Execution',
      description: 'Income from executing government and private sector projects as an approved vendor.'
    },
    {
      title: 'Brokerage Fees',
      description: 'Revenue from investment advisory, brokerage commissions, and strategic partnerships with Sharekhan Securities Ltd.'
    },
    {
      title: 'Trade Margins',
      description: 'Margins and service fees from international trade, logistics, and electrical equipment distribution.'
    },
    {
      title: 'Real Estate',
      description: 'Profit from land sales, real estate transactions, and financial services for property buyers.'
    }
  ];
}
