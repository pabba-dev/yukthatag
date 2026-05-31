import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class Contact {
  onSubmit() {
    // Handle form submission
    alert('Thank you for your message! We will get back to you soon.');
  }
}
