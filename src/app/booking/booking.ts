import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './booking.html',
  styleUrls: ['./booking.css']
})
export class BookingComponent {
  bookingData = {
    service: 'Hydrating Facial',
    date: '',
    time: '10:00 AM',
    name: ''
  };

  
  
  constructor() {}

  onConfirm() {
    
    if (this.bookingData.name && this.bookingData.date) {
      
    
      alert(`hello ${this.bookingData.name}, yours ${this.bookingData.service} appointment succesfully booked`);
      
      console.log('Booking Data:', this.bookingData);
      
      
      this.bookingData.name = '';
      this.bookingData.date = '';
    } else {
      alert('please add your name and date.');
    }
  }
}