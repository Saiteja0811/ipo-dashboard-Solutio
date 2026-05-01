import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  email = '';
  password = '';
  loginError = false;

  constructor(private router: Router) {}

  onLogin() {
    // Demo logic: approve if email contains gmail
    if (this.email.toLowerCase().includes('gmail.com') && this.password.length > 0) {
      this.loginError = false;
      this.router.navigate(['/apply-ipo']);
    } else {
      this.loginError = true;
    }
  }
}
