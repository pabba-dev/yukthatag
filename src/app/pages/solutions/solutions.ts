import { Component } from '@angular/core';

@Component({
  selector: 'app-solutions',
  standalone: true,
  imports: [],
  templateUrl: './solutions.html',
  styleUrl: './solutions.scss'
})
export class Solutions {
  problems = [
    {
      icon: 'fas fa-search',
      title: 'Limited Access to Trusted Vendors',
      description: 'Many businesses struggle to find reliable defense and railway vendors for high-value contracts.'
    },
    {
      icon: 'fas fa-puzzle-piece',
      title: 'Fragmented Investment Solutions',
      description: 'Retail and institutional investors lack integrated, trustworthy platforms for strategic stock market participation.'
    },
    {
      icon: 'fas fa-file-contract',
      title: 'Complex Import-Export Compliance',
      description: 'Companies face regulatory hurdles, delays, and high costs in international trade and logistics.'
    },
    {
      icon: 'fas fa-cogs',
      title: 'Operational Inefficiencies',
      description: 'Diversified businesses often struggle to scale efficiently across multiple sectors without strong leadership and structured processes.'
    }
  ];

  solutions = [
    {
      number: '01',
      title: 'Trusted Vendor Network',
      description: 'Establish reliable partnerships for defense and railway contracts to ensure compliance and timely delivery.'
    },
    {
      number: '02',
      title: 'Integrated Investment Support',
      description: 'Provide seamless stock market advisory and partnership solutions for retail and institutional investors.'
    },
    {
      number: '03',
      title: 'Streamlined Import-Export Operations',
      description: 'Simplify international trade through end-to-end logistics, regulatory guidance, and efficient supply chain management.'
    },
    {
      number: '04',
      title: 'Operational Excellence Framework',
      description: 'Implement structured processes and expert leadership to scale diversified operations efficiently across sectors.'
    }
  ];

  roadmap = [
    {
      title: 'Geographic Expansion',
      description: 'Enter new regional and national markets for defense, railway, and real estate services.'
    },
    {
      title: 'Partnership Growth',
      description: 'Strengthen existing alliances and onboard strategic partners for investments and trade operations.'
    },
    {
      title: 'Technology Integration',
      description: 'Implement digital tools for stock market advisory, import-export logistics, and operational efficiency.'
    },
    {
      title: 'Service Diversification',
      description: 'Introduce complementary services like home loans, electrical distribution, and specialized trade solutions.'
    },
    {
      title: 'Talent Acquisition',
      description: 'Hire skilled professionals to scale operations and manage multi-sector projects effectively.'
    },
    {
      title: 'Brand Visibility',
      description: 'Enhance marketing, investor outreach, and digital presence to attract clients and strategic collaborators.'
    }
  ];
}
