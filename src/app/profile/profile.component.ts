import { Component } from '@angular/core';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {
  user: UserProfile = {
    name: 'Josh',
    email: 'Something@example.com',
    age: 19,
    location: 'Manila',
    bio: 'Nag E-Exam LMAO!'
  };
}
export interface UserProfile {
  name: string;
  email: string;
  age: number;
  location: string;
  bio: string;
}

