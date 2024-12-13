import { Component, Input, OnInit } from '@angular/core';
import { StorageService } from '../../services/storage.service';
import { User } from '../../models/user.model';
import { CreneauService } from '../../services/creneau.service';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})



export class ProfileComponent implements OnInit {

currentUser: User = {
  id: '',  
  fname: '',
    lname: '',
    email: '',
    phone: ''
  };

  inscriptions = []

  message = '';

  constructor(private storageService: StorageService, private creneauService: CreneauService, private userService: UserService, private router:Router) { }

  ngOnInit(): void {
    this.currentUser = this.storageService.getUser();
    if (this.currentUser.id) {
    this.loadUserProfile();
    this.getInscriptions(this.currentUser.id);
    }
  }

loadUserProfile(): void {
  this.userService.get(this.currentUser.id)
  .subscribe({
    next: (data:any) => {
      this.currentUser = data; // Mettez à jour les données avec ce que vous récupérez du backend
    },
    error: (err:any) => console.error('Erreur de récupération du profil', err)
  });
}

  getInscriptions(userId:any): void {
    this.creneauService.getInscriptionsByUser(userId)
      .subscribe({
        next: (data) =>{
          this.inscriptions = data;
          console.log(this.inscriptions)
        },
        error: (e) =>console.error(e)
      });
  }

  
  updateUser(): void {
    this.message = '';

    this.userService.update(this.currentUser)
      .subscribe({
        next: (res) => {
          console.log(res);
          this.message = 'Le profile a été mis à jour. Vous allez être redirigé vers votre profile...';
          setTimeout(() => {this.router.navigate(['/profile'])},2000);
        },
        error: (e) => console.error(e)
      });
  }

}