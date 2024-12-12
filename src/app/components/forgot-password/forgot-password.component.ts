import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.css'
})
export class ForgotPasswordComponent {

  form: any = {
    email: null
  };

  message = '';

  constructor(private route: ActivatedRoute, private router: Router, private authService: AuthService) {
    //this.token = this.route.snapshot.paramMap.get('token')!;
  }

  onSubmit(): void {
    
    this.sendMail();
    
  }

  sendMail(): void {
    const email = this.form.email;
// Appel API pour réinitialiser le mot de passe
this.authService.sendMail(email).subscribe({
  next: response => {
    console.log('Email envoyé');
    this.message = 'Un email avec un lien pour réinitialiser votre mot de passe vous a été envoyé. Veuillez consulter votre boîte mail.';
  },
  error: (e) =>console.error(e)
})
}
}
