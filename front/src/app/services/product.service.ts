import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { map } from 'rxjs';
import { response } from 'express';

export interface Product {
  product_id: string;
  name: string;
  image: string;
  category: string;
  price: number;
  description: string;
  rating: number;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private http: HttpClient) { }

  getProducts(categories: string[], minprice: number, maxprice: number) {
    let params = new HttpParams()
      .set('categories', categories.join(','))
      .set('minprice', minprice.toString())
      .set('maxprice', maxprice.toString());

    return this.http.get<{ status: string, message: string, data: Product[]
    }>("http://localhost:8080/api/products/catalogue", {params: params})
    .pipe(map(response => response.data));
  }

  getAProduct(productId: string) {
    let params = new HttpParams().set('productId', productId);

    return this.http.get<{status: string, message: string, data: Product}>(
      "http://localhost:8080/api/products", {params: params})
      .pipe(map(response => response.data));
  }
}
