import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { map } from 'rxjs';
import { AuthService } from './auth.service';

export interface CartItem {
  productId: string,
  name: string,
  price: number,
  amount: number
}

@Injectable({
  providedIn: 'root'
})
export class CartService {

  constructor(
    private http: HttpClient,
    private authService: AuthService
  ) { }

  addToCart (productId: string, amount: number) {
    const headers = this.authService.getTokenHeaders();

    return this.http.put<{ status: string, message: string }>(
      "http://localhost:8080/api/customer/cart/item",
      {productId: productId, amount: amount}, {headers: headers})
                        .pipe(map(response => response.message));
  }

  getCart () {
    const headers = this.authService.getTokenHeaders();

    return this.http.get<{status: string, message: string, data: CartItem[]}>(
      "http://localhost:8080/api/customer/cart", {headers: headers})
      .pipe(map(response => response.data));

  }

  removeFromCart (id: string) {
    const headers = this.authService.getTokenHeaders();

    let params = new HttpParams().set('productId', id);

    return this.http.delete<{ status: string, message: string }>(
      "http://localhost:8080/api/customer/cart/item", {headers: headers, params: params})
      .pipe(map(response => response.message));
  }

  clearCart () {
    const headers = this.authService.getTokenHeaders();

    return this.http.delete<{ status: string, message: string }>(
      "http://localhost:8080/api/customer/cart", {headers: headers})
      .pipe(map(response => response.message));
  }
}
