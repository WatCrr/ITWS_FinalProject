import { Component, OnInit } from '@angular/core';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {

  constructor(public authService: AuthService) {}

  ngOnInit(): void {
    if (localStorage.getItem('token')) {
      this.authService.getUserInfo()
      .subscribe({
        next: (user) => console.log(user),
        error: (err) => {
          if (err.status == 401) {
            this.authService.unauthorizeUser();
          } else {
            console.error('No user data returned', err);
          }
        }
      });
    }
  }

  title = 'app-angular-01';
}
