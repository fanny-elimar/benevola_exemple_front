import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { StorageService } from '../../services/storage.service';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent  implements OnInit {
  form: any = {
    email: null,
    password: null
  };
  isLoggedIn = false;
  isLoginFailed = false;
  errorMessage = '';
  roles: string[] = [];

  constructor (private authService: AuthService, private storageService: StorageService, private router: Router ) {}

  ngOnInit(): void {
    if (this.storageService.isLoggedIn()) {
      this.isLoggedIn = true;
      this.roles = this.storageService.getUser().roles;
    }
  }

  onSubmit(): void {
    const {email, password} = this.form;

    this.authService.login(email,password).subscribe({
      next: data => {
        console.log(data)
        if (data && data.token) {
        localStorage.setItem('authToken', data.token);
        this.storageService.saveUser(data);
        this.isLoginFailed = false;
        this.isLoggedIn = true,
        this.roles = this.storageService.getUser().roles;
        this.authService.setLoginStatus(true);
        this.router.navigate(['/creneaux']);
        }
        
      },
      error: e => {
        this.errorMessage = e.error.message;
        this.isLoginFailed = true;
      }
    });
  }



  redirectToCreneaux() {

        this.router.navigate(['/creneaux']);

  }

  onForgotPassword() {
    // Redirection vers la page de réinitialisation du mot de passe
    this.router.navigate(['/forgot-password']);
  }
}
