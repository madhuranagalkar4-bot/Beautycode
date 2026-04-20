import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private items: any[] = [];

  constructor() { }

  addToCart(product: any) {
    this.items.push(product);
  }

  getItems() {
    return this.items;
  }

  // >>> HA FUNCTION ADD KAR <<<
  clearCart() {
    this.items = [];
    return this.items;
  }

  getTotalPrice() {
    return this.items.reduce((total, item) => total + item.price, 0);
  }

  removeItem(index: number) {
    this.items.splice(index, 1);
  }
}