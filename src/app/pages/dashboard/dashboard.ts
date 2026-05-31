import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { User } from 'firebase/auth';
import { FirebaseService } from '../../services/firebase.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {
  user: User | null = null;
  userName = '';

  constructor(private firebaseService: FirebaseService) {}

  ngOnInit() {
    this.firebaseService.currentUser$.subscribe(user => {
      this.user = user;
      this.userName = user?.displayName || user?.email?.split('@')[0] || 'User';
    });
  }
}
