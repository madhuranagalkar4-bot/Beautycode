import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class Contact {
  contactData = {
    name: '',
    email: '',
    message: ''
  };

  onSubmit() {
    if (this.contactData.name && this.contactData.email && this.contactData.message) {
      alert(`Thank you ${this.contactData.name}! Your message has been sent successfully.`);
      
      console.log('Contact Form Data:', this.contactData);

      this.contactData = {
        name: '',
        email: '',
        message: ''
      };
    } else {
      alert('Please fill all the fields before submitting.');
    }
  }
}