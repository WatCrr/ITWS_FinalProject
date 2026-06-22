import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { NgForm, NgModel } from '@angular/forms';


@Component({
  selector: 'app-profile',
  standalone: false,
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit{
  errorExists = false;
  errorText = "";

  firstName: string = "";
  lastName: string = "";
  email: string = "";
  phone: string = "";
  address: string = "";
  password: string = "";

  constructor(private router: Router, private authService: AuthService) { }

  ngOnInit(): void {
    if (this.authService.isLoggedIn()) {
      this.getUser();
    }
    else {
      this.router.navigate(['']);
    }
  }

  getUser() {
    this.authService.getUserInfo()
      .subscribe({
        next: (user) => {
          this.firstName = user.firstName ;
          this.lastName = user.lastName ;
          this.email = user.email ;
          this.phone = user.phone ;
          this.address = user.address ;
        },
        error: (err) => console.error('No user data returned', err)
      });
  }

  onSubmitPersonal() {
    this.authService.updateUser({firstName: this.firstName,
                                lastName: this.lastName,
                                email: this.email,
                                phone: this.phone,
                                address: this.address})
        .subscribe({
          next: (user) => {
            this.firstName = user.firstName ;
            this.lastName = user.lastName ;
            this.email = user.email ;
            this.phone = user.phone ;
            this.address = user.address ;
          },
          error: (err) => {
            console.error('Error:', err);
            this.errorExists = true;
            this.errorText = err;
          }
        });
  }

  onSubmitPassword() {
    this.authService.updateUser({password: this.password})
        .subscribe({
          next: (user) => {
            this.firstName = user.firstName ;
            this.lastName = user.lastName ;
            this.email = user.email ;
            this.phone = user.phone ;
            this.address = user.address ;
            this.password = "";
          },
          error: (err) => {
            console.error('Error:', err);
            this.errorExists = true;
            this.errorText = err;
          }
        });
  }

  logout() {
    this.authService.unauthorizeUser();
  }
}
