import { Component } from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { StorageService } from '../../services/storage.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-logout',
  templateUrl: './logout.component.html',
  styleUrl: './logout.component.css'
})
export class LogoutComponent {

  isLoggedIn = false;

  constructor (private authService: AuthService, private storageService: StorageService, private router: Router ) {}

  ngOnInit() {
    this.authService.logout().subscribe({
      next: res => {
        console.log(res);
        this.storageService.clean();
    this.authService.setLoginStatus(false);
    this.isLoggedIn = false;
        this.router.navigate(['/'])/*.then(() => {
          window.location.reload(); // Recharge la page d'accueil (comme une "réinitialisation")
        });*/
      },
      error: e => {
        console.log(e);
      }
    })
  }

  /*logout(event: Event): void {
    event.preventDefault();
    this.storageService.clean();
    this.authService.setLoginStatus(false);
    this.isLoggedIn = false;
    this.authService.logout().subscribe({
      next: res => {
        console.log(res);
        this.router.navigate(['/']).then(() => {
          window.location.reload(); // Recharge la page d'accueil (comme une "réinitialisation")
        });
      },
      error: e => {
        console.log(e);
      }
    })

}*/
}
