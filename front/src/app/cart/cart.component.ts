import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../services/cart.service';
import { CartItem } from '../services/cart.service';
import { OrderService } from '../services/order.service';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})
export class CartComponent implements OnInit {

  constructor(
    private cartService: CartService,
    private orderService: OrderService
  ) {}

  cart: CartItem[] = [];

  ngOnInit(): void {
      this.loadCart()
  }

  loadCart () {
    this.cartService.getCart()
    .subscribe({
      next: (cart) => this.cart = cart,
      error: (err) => {
        console.error('Error loading products', err);

      }
    })
  }

  onRemove(productId: string) {
    this.cartService.removeFromCart(productId)
    .subscribe({
      next: (message) => {
        console.log(message);
        this.loadCart();
      },
      error: (err) => console.error(err)
    })
  }

  getTotalPrice() {
    return this.cart.reduce((sum, item) => sum + (item.price * item.amount), 0);
  }

  onClear() {
    this.cartService.clearCart()
    .subscribe({
      next: (message) => {
        console.log(message);
        this.loadCart();
      },
      error: (err) => console.error(err)
    })
  }

  onOrder(i: number) {
    this.orderService.makeOrder({
      productId: this.cart[i].productId,
      amount: this.cart[i].amount })
      .subscribe({
        next: (message) => {
          console.log(message);
          this.onRemove(this.cart[i].productId)
        },
        error: (err) => console.error(err)
        })
  }
}
