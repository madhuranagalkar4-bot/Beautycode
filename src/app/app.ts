import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HomeComponent } from './home/home';
import { Addtocart } from './addtocart/addtocart';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  isLoggedIn: boolean = false;
  showLogin: boolean = false;

  logout() {
    this.isLoggedIn = false;
    this.showLogin = false;
  }
}