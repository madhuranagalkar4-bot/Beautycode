import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent {
  isLoggedIn: boolean = false;
  isModalOpen: boolean = false; 
  userId: string = '';
  password: string = '';

  openLogin() {
    this.isModalOpen = true;
  }

  closeLogin() {
    this.isModalOpen = false;
    this.userId = '';
    this.password = '';
  }

  onLogin() {
    if (this.userId && this.password) {
      this.isLoggedIn = true;
      this.isModalOpen = false;
      alert('Login Successful! Welcome to The Beauty Cart.');
      this.userId = '';
      this.password = '';
    } else {
      alert('Please enter User ID and Password');
    }
  }
}