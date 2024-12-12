import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { phoneValidator } from '../../validators/phoneValidator';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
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

  constructor(private authService: AuthService) { }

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
