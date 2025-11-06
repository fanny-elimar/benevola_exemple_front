import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css', '../../../styles.css']
})
export class ResetPasswordComponent {
  token: string='';
  form: any = {
    newPassword: null
  };
  user?: User;
  message = '';
  isResetPasswordFailed = false;
  errorMessage = '';

  passwordComplexity(password: string): boolean {
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+=[\]{};':"\\|,.<>/?]).{8,}$/;
  return regex.test(password);
}

isPasswordInvalid(passwordErrors: any, password: string): boolean {
    // true si le mot de passe est invalide
    return !!passwordErrors || !this.passwordComplexity(password);
  }

  constructor(private route: ActivatedRoute, private router: Router, private authService: AuthService) {
    this.token = this.route.snapshot.paramMap.get('token')!;
  }

  ngOnInit(): void {
    
    
    this.getUserByToken(this.token);
    }
  

  onSubmit(): void {
    this.resetPassword();
  }

  resetPassword(): void {
    const newPassword = this.form;
// Appel API pour réinitialiser le mot de passe
this.authService.resetPassword(this.token, this.form.newPassword).subscribe({
  next: response => {
    console.log('Mot de passe réinitialisé');
    this.isResetPasswordFailed = false;
    this.message = 'Le mot de passe a bien été mis à jour.'
  },
  error: error => {
    console.error('Erreur', error);
    this.errorMessage = error.error.message;
    this.isResetPasswordFailed = true;
  }
});
  }

  getUserByToken(token:any) : void {
    this.authService.getUserByToken(token).subscribe({
      next: data => {
        this.user = data
        console.log(this.user)
      },
      error: error => {
        console.error(error)
      }
    })
  }
}