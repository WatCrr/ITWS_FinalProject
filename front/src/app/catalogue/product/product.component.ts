import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';
import { ActivatedRoute } from '@angular/router';
import { AuthService } from '../../services/auth.service';


@Component({
  selector: 'app-product',
  standalone: false,
  templateUrl: './product.component.html',
  styleUrl: './product.component.css'
})
export class ProductComponent implements OnInit {
  productId: string = "";
  product: any = undefined;
  reviews: any[] = [];

  constructor (
    private route: ActivatedRoute,
    private productService: ProductService,
    private orderService: OrderService,
    private cartService: CartService,
    public authService: AuthService
  ) { }

  ngOnInit(): void {
    this.productId = this.route.snapshot.paramMap.get('id')!;
    this.loadData()
  }

  loadData() {
    this.productService.getAProduct(this.productId)
    .subscribe({
        next: (product) => this.product = product,
        error: (err) => console.error('Error loading product', err)
      });
    this.orderService.getReviews(this.productId)
    .subscribe({
        next: (reviews) => this.reviews = reviews,
        error: (err) => console.error('Error loading reviews', err)
      });
  }

  onAdd() {
    this.cartService.addToCart(this.productId, 1).subscribe({
      next: (message) => console.log(message),
      error: (err) => console.error(err)
    })
  }

}
