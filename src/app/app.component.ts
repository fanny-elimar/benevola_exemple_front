import { Component, OnInit } from '@angular/core';
import { AuthService } from './services/auth.service';
import { StorageService } from './services/storage.service';
import { Router } from '@angular/router';
import { PrintService } from './services/print.service';
declare var bootstrap: any; // pour accéder à Bootstrap Collapse

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  title = 'angular';
  adressemail= 'mail@association.fr';
  SYMBOLE = '@';
  year = new Date();

  private roles: string[] = [];
  isLoggedIn = false;
  email?: string;
  fname?: string;
  lname?: string;
  hasAdminRole = false;
  hasGestionnaireRole = false;
  hasGestionnaireOrAdminRole = false;

  constructor(private storageService: StorageService, private authService: AuthService, private router: Router,
    public printService: PrintService
  ) { }

  ngOnInit(): void {
    this.authService.isLoggedIn$.subscribe((isLoggedIn) => {
      this.isLoggedIn = isLoggedIn; // Mettre à jour l'état de connexion
      this.hasAdminRole = this.storageService.hasAdminRole();
    this.hasGestionnaireRole = this.storageService.hasGestionnaireRole();
    this.hasGestionnaireOrAdminRole = this.storageService.hasGestionnaireOrAdminRole();
    });
    //this.isLoggedIn = this.storageService.isLoggedIn();
    

    if (this.isLoggedIn) {
      const user = this.storageService.getUser();
      this.roles = user.roles;
      this.email = user.email;
      this.fname = user.fname;
      this.lname = user.lname;
    }
  }

    closeNavbar() {
    const navbarCollapse = document.querySelector('.navbar-collapse');
    const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
    if (bsCollapse) {
      bsCollapse.hide();
    }
  }

  /*
  logout(event: Event): void {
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
  }
    */
}
