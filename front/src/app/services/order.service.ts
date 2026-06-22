import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { map } from 'rxjs';
import { AuthService } from './auth.service';
import { response } from 'express';

export interface Order {
  orderId: string,
  productId: string,
  name: string,
  price: number,

  amount: number,
  date: Date,
  status: string,
  rating: number,
  review: string
}

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) { }

  makeOrder(order: {
    productId: string,
    amount: number}) {
    const headers = this.authService.getTokenHeaders();

    return this.http.post<{ status: string, message: string }>(
      "http://localhost:8080/api/customer/orders",
      order, {headers: headers})
                        .pipe(map(response => response.message));
  }

  getCustomersOrders() {
    const headers = this.authService.getTokenHeaders();
    
    return this.http.get<{status: string, message: string, data: Order[]}>(
      "http://localhost:8080/api/customer/orders/all", {headers: headers})
      .pipe(map(response => response.data));
  }

  //
  editOrderReview(orderId: string, rating: number, review: string) {
    const headers = this.authService.getTokenHeaders();
    const body = {orderId: orderId, rating: rating, review: review};
    
    return this.http.put<{ status: string, message: string }>(
      "http://localhost:8080/api/customer/orders/review",body, {headers: headers}).
      pipe(map(response => response.message));
  }

  editOrderStatus(orderId: string, status: string) {
    const headers = this.authService.getTokenHeaders();
    const body = {orderId: orderId, status: status};

    return this.http.put<{ status: string, message: string }>(
      "http://localhost:8080/api/customer/orders/status", body, {headers: headers}).
      pipe(map(response => response.message));
  }
  //

  deleteOrder(orderId: string) {
    const headers = this.authService.getTokenHeaders();

    let params = new HttpParams().set('orderId', orderId);

    return this.http.delete<{ status: string, message: string }>(
      "http://localhost:8080/api/customer/orders", {headers: headers, params: params}).
      pipe(map(response => response.message));
  }

  getReviews(productId: string) {

    let params = new HttpParams().set('productId', productId);

    return this.http.get<{ status: string, message: string, data: {rating: number, review: string}[] }>(
      "http://localhost:8080/api/products/reviews", {params: params})
      .pipe(map(response => response.data));
  }
  
}
