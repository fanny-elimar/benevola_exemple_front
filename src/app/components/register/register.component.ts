import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { phoneValidator } from '../../validators/phoneValidator';
import { StorageService } from '../../services/storage.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent implements OnInit{
  form: any = {
    fname: null,
    lname: null,
    email: null,
    password: null,
    phone: null
  };
  isSuccessful = false;
  isSignUpFailed = false;
  errorMessage = '';
  isLoggedIn = false;
  acceptPrivacyPolicy = false;

passwordComplexity(password: string): boolean {
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+=[\]{};':"\\|,.<>/?]).{8,}$/;
  return regex.test(password);
}

isPasswordInvalid(passwordErrors: any, password: string): boolean {
    // true si le mot de passe est invalide
    return !!passwordErrors || !this.passwordComplexity(password);
  }

  constructor(private authService: AuthService, private storageService:StorageService) { }

  ngOnInit(): void {
    this.isLoggedIn = this.storageService.isLoggedIn();
  }
  
  onSubmit(): void {
    const { fname, lname, email, password, phone } = this.form;

    this.authService.register(fname, lname, email, password, phone).subscribe({
      next: data => {
        console.log(data);
        this.isSuccessful = true;
        this.isSignUpFailed = false;
      },
      error: err => {
        this.errorMessage = err.error.message;
        this.isSignUpFailed = true;
      }
    });
  }
}
