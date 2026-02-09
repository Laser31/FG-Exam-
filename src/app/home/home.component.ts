import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  appTitle: string = 'Welcome to My Angular App';
  appDescription: string = 'This is a simple Angular application for learning purposes.';
  userCount: number = 1500;
  isLoggedIn: boolean = true;
}

