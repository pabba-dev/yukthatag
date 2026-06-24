import { Component } from '@angular/core';

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [],
  templateUrl: './team.html',
  styleUrl: './team.scss'
})
export class Team {
  expandedCards: Set<string> = new Set();

  toggleCard(name: string) {
    if (this.expandedCards.has(name)) {
      this.expandedCards.delete(name);
    } else {
      this.expandedCards.add(name);
    }
  }

  isExpanded(name: string): boolean {
    return this.expandedCards.has(name);
  }

  teamMembers = [
    {
      name: 'Darapureddy Raja Shekar',
      role: 'Managing Partner',
      photo: 'assets/images/team/raja-shekar.webp',
      bio: 'A seasoned professional with a Master\'s in M.Com and a Fellowship in Human Resource Management (USA), bringing 25 years of strategic and operational expertise across multi-sector businesses.',
      highlights: ['M.Com', 'Fellowship HRM (USA)', '25+ Years Experience'],
      expertise: [
        'Strategic Management',
        'Human Resource Management',
        'Multi-Sector Operations',
        'Business Development',
        'Financial Strategy',
        'Stakeholder Management'
      ],
      strength: 'Seasoned leader with global exposure and 25+ years of multi-sector expertise, delivering strategic and operational excellence across diverse business environments.'
    },
    {
      name: 'Sai Prasad Talari',
      role: 'Managing Partner',
      photo: 'assets/images/team/sai-prasad.webp',
      bio: 'An experienced professional with a PG in Nemorology and BBA in Management, bringing 20 years of professional experience focused on strategic planning, business management, and operational growth across sectors.',
      highlights: ['PG Nemorology', 'BBA Management', '20 Years Experience'],
      expertise: [
        'Strategic Planning',
        'Business Management',
        'Operations Management',
        'Team Leadership',
        'Process Improvement',
        'Organizational Development'
      ],
      strength: 'Strong planning and management skills with extensive experience in leading teams, driving business objectives, and implementing effective operational strategies.'
    },
    {
      name: 'Pavan Kumar Verma',
      role: 'Managing Partner',
      photo: 'assets/images/team/pavan-kumar.webp',
      bio: 'A technically proficient leader with a B.Tech degree and 12 years of experience, specializing in operational excellence, project execution, and multi-sector business management.',
      highlights: ['B.Tech', '12 Years Experience', 'Operations Expert'],
      expertise: [
        'Project Execution',
        'Operational Excellence',
        'Technical Management',
        'Defense Contracting',
        'Railway Projects',
        'Quality Compliance'
      ],
      strength: 'Technically proficient leader with a proven track record in executing complex projects with precision, compliance, and efficiency across multiple sectors.'
    }
  ];
}
