import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  errorExists = false;
  errorText = "";

  constructor(private router: Router, private authService: AuthService) { }

  onSubmit(form: NgForm) {
    this.authService.registerUser({firstName: form.value.fname,
                                   lastName: form.value.sname,
                                   email: form.value.email,
                                   phone: form.value.phone,
                                   address: form.value.address,
                                   login: form.value.login,
                                   password: form.value.password})
        .subscribe({
          next: (savedCustomer) => {
            console.log(savedCustomer);
            this.router.navigate(['login'])
          },
          error: (err) => {
            console.error('Error:', err);
            this.errorExists = true;
            this.errorText = "Login occupied";
          }
        });
  }
}
