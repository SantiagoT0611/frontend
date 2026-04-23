import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../../core/services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {

  username = '';
  password = '';
  loading = false;

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

 login() {
  this.loading = true;

  this.auth.login({
    username: this.username,
    password: this.password
  }).subscribe({
    next: (res) => {

      console.log('LOGIN OK', res);

     
      localStorage.setItem('token', res.token);

     
      this.router.navigate(['/students']);
    },

    error: (err) => {
      console.error('LOGIN ERROR', err);
      this.loading = false;
    }
  });
}
}