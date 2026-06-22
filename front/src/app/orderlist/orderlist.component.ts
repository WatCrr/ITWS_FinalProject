import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { OrderService } from '../services/order.service';
import { Order } from '../services/order.service';

@Component({
  selector: 'app-orderlist',
  standalone: false,
  templateUrl: './orderlist.component.html',
  styleUrl: './orderlist.component.css'
})
export class OrderlistComponent implements OnInit {

  orders: Order[] = [];

  isCompleted = function(o: Order) { return o.status == "completed" };
  isCanceled = function(o: Order) { return o.status == "canceled" };
  isOngoing = function(o: Order) { return o.status == "ongoing" };

  constructor( private orderService: OrderService ) {}

  ngOnInit(): void {
      this.loadOrders();
  }

  loadOrders () {
    this.orderService.getCustomersOrders()
    .subscribe({
      next: (orders) => this.orders = orders,
      error: (err) => console.error('Error loading orders', err)
    })
  }

  onCancel(orderId: string) {
    this.orderService.editOrderStatus(orderId, "canceled")
    .subscribe({
      next: (message) => {
        console.log(message);
        this.loadOrders();
      },
      error: (err) => console.error(err)
    });
  }

  onComplete(orderId: string) {
    this.orderService.editOrderStatus(orderId, "completed")
    .subscribe({
      next: (message) => {
        console.log(message);
        this.loadOrders();
      },
      error: (err) => console.error(err)
    });
  }

  onReorder(orderId: string) {
    this.orderService.editOrderStatus(orderId, "ongoing")
    .subscribe({
      next: (message) => {
        console.log(message);
        this.loadOrders();
      },
      error: (err) => console.error(err)
    });
  }

  onComment(orderId: string, rating: number, review: string) {
    this.orderService.editOrderReview(orderId, rating, review)
    .subscribe({
      next: (message) => {
        console.log(message);
        this.loadOrders();
      },
      error: (err) => console.error(err)
    })
  }

  onDelete(orderId: string) {
    this.orderService.deleteOrder(orderId)
    .subscribe({
      next: (message) => {
        console.log(message);
        this.loadOrders();
      },
      error: (err) => console.error(err)
    });
  }

}
