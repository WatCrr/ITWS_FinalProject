import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductService } from '../services/product.service';
import { Product } from '../services/product.service';
import { CartService } from '../services/cart.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-catalogue',
  standalone: false,
  templateUrl: './catalogue.component.html',
  styleUrl: './catalogue.component.css'
})
export class CatalogueComponent implements OnInit {
  categories = ["bread", "pie", "biscuit", "pastry"];
  minPrice = 0;
  maxPrice = 750;

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    public authService: AuthService
  ) {}

  products: Product[] = [];

  ngOnInit(): void {
    this.onSubmit()
  }

  onSubmit() {
    this.productService.getProducts(this.categories, this.minPrice, this.maxPrice)
      .subscribe({
        next: (products) => this.products = products,
        error: (err) => console.error('Error loading products', err)
      });
  }

  onAdd(id: string) {
    this.cartService.addToCart(id, 1).subscribe({
      next: (message) => console.log(message),
      error: (err) => console.error(err)
    })
  }

}
