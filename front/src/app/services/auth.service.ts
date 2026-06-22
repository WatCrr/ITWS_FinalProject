import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { map } from 'rxjs';
import { response } from 'express';
import { Router } from '@angular/router';

export interface User{
  firstName: string,
  lastName: string,
  email: string,
  phone: string,
  address: string,
  login: string,
  password: string,
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  //cur_token: string | null = null;

  constructor(
    private http: HttpClient,
    private router: Router
  ) { }

  getTokenHeaders () {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('No token');
    }
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'token': token
    });
    return headers;
  }

  getTokenPayload(token: string): any {
    try {
      const payload = atob(token.split('.')[1]);
      return JSON.parse(payload);
    } catch (err) {
      console.log(err);
    }
  }

  isLoggedIn(): boolean {
    const token = localStorage.getItem('token');
    if (!token) return false;

    const payload = this.getTokenPayload(token);
    if (!payload) return false;

    const exp = payload.exp;
    const now = Math.floor(Date.now() / 1000);
    return exp > now;
  }

  registerUser (user: User) {
    let headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json');
    return this.http.post<{ status: string, message: string, data: User }>('http://localhost:8080/api/customer',
                          user, {headers}).pipe(map(res => res.data));
  }

  authorizeUser (login: string, password: string) {
    let headers = new HttpHeaders();
    headers.append('Content-Type', 'application/json');
    return this.http.post<{ status: string, message: string, data: string }>('http://localhost:8080/api/customer/auth',
                          {login: login, password: password}, {headers}).pipe(map(res => res.data));
  }

  storeUser (token: string) {
    localStorage.setItem('token', token);
    //this.cur_token = token;
  }

  unauthorizeUser () {
    localStorage.clear();
    this.router.navigate(['']);
    //this.cur_token = null;
  }

  getUserInfo () {
    const headers = this.getTokenHeaders();

    return this.http.get<{ status: string, message: string, data: {firstName: string,
                                                                   lastName: string,
                                                                   email: string,
                                                                   phone: string,
                                                                   login: string,
                                                                   address: string}
                         }>("http://localhost:8080/api/customer", {headers})
                        .pipe(map(response => response.data));
  }

  updateUser (changes: any) {
    const headers = this.getTokenHeaders();

    return this.http.put<{status: string, message: string, data: {firstName: string,
                                                                  lastName: string,
                                                                  email: string,
                                                                  phone: string,
                                                                  login: string,
                                                                  address: string}
                        }>("http://localhost:8080/api/customer", changes, {headers})
                        .pipe(map(response => response.data));
  }
}
