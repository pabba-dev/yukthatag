import { Component } from '@angular/core';

@Component({
  selector: 'app-team',
  standalone: true,
  imports: [],
  templateUrl: './team.html',
  styleUrl: './team.scss'
})
export class Team {
  teamMembers = [
    {
      name: 'Darapureddy Raja Shekar',
      role: 'Managing Partner',
      bio: 'A seasoned professional with a Master\'s in M.Com and a Fellowship in Human Resource Management (USA), bringing 25 years of strategic and operational expertise across multi-sector businesses.',
      highlights: ['M.Com', 'Fellowship HRM (USA)', '25+ Years Experience']
    },
    {
      name: 'Pavan Kumar Verma',
      role: 'Managing Partner',
      bio: 'A technically proficient leader with a B.Tech degree and 12 years of experience, specializing in operational excellence, project execution, and multi-sector business management.',
      highlights: ['B.Tech', '12 Years Experience', 'Operations Expert']
    },
    {
      name: 'Sai Prasad Talari',
      role: 'Managing Partner',
      bio: 'An experienced professional with a B.Com degree and 15 years in business operations, focused on financial management, strategic planning, and operational growth across sectors.',
      highlights: ['B.Com', '15 Years Experience', 'Financial Management']
    }
  ];
}
