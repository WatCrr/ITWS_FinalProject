import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  errorExists = false;
  errorText = "";

  constructor(private router: Router, private authService: AuthService) { }

  onSubmit(form: NgForm) {
    this.authService.authorizeUser(form.value.login, form.value.password).subscribe({
      next: (token) => {
            this.authService.storeUser(token);
            this.router.navigate(['profile']);
          },
          error: (error) => {
            console.error('Error:', error);
            this.errorExists = true;
            this.errorText = "Wrong Login or password";
          }
    });
  }

}
