import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../cart';

@Component({
  selector: 'app-addtocart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './addtocart.html',
  styleUrls: ['./addtocart.css']
})
export class Addtocart implements OnInit {
  cartItems: any[] = [];
  total: number = 0;

  constructor(private cartService: CartService) { }

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart() {
    this.cartItems = this.cartService.getItems();
    this.calculateTotal();
  }

  removeItem(index: number) {
    this.cartService.removeItem(index);
    this.loadCart();
  }

  calculateTotal() {
    this.total = this.cartService.getTotalPrice();
  }

  checkout() {
    if (this.cartItems.length > 0) {
      alert('Your order has been placed successfully! ✨');
      this.cartService.clearCart();
      this.loadCart();
    } else {
      alert('Your cart is empty!');
    }
  }
}