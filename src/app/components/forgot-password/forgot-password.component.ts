import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { StorageService } from '../../services/storage.service';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.css'
})
export class ForgotPasswordComponent implements OnInit {

  form: any = {
    email: null
  };
  isLoggedIn = false;

  message = '';

  constructor(private route: ActivatedRoute, private router: Router, private authService: AuthService, private storageService: StorageService) {
    //this.token = this.route.snapshot.paramMap.get('token')!;
  }

  ngOnInit(): void {
    if (this.storageService.isLoggedIn()) {
      this.isLoggedIn = true;
    }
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
    this.message = 'Un email avec un lien pour réinitialiser votre mot de passe vous a été envoyé. Veuillez consulter votre boîte mail. Le mail peut prendre quelques minutes à arriver ou atterrir dans les spams...';
  },
  error: (e) =>console.error(e)
})
}
}
