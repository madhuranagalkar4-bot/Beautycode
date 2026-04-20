import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../cart';

export interface products {
  id: number;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  image: string;
  isNew: boolean;
  rating: number;
}

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrls: ['./products.css']
})
export class ProductsComponent implements OnInit {

  products: products[] = [
    {
      id: 1,
      name: 'Alo vera gel',
      category: 'skin care',
      price: 499,
      oldPrice: 599,
      image: 'Aloo vera Gel.jpg', 
      isNew: true,
      rating: 5
    },
    {
      id: 2,
      name: 'Cleansing balm',
      category: 'lip care',
      price: 350,
      image: 'Cleansing balm.jpg',
      isNew: false,
      rating: 4
    },
    {
      id: 3,
      name: 'Sun Protection SPF 50',
      category: 'Sunscreen',
      price: 650,
      oldPrice: 750,
      image: 'Sunscreen.jpg',
      isNew: true,
      rating: 5
    },
    {
      id: 4,
      name: 'Roes Water Toner',
      category: 'Toner',
      price: 299,
      image: 'RoesWaterToner.jpg',
      isNew: false,
      rating: 4
    }
  ];

  constructor(private cartService: CartService) { }

  ngOnInit(): void { }

  addToCart(product: products) {
    this.cartService.addToCart(product);
    alert(`${product.name} product added successfully!`);
  }
}