import { Component, Input, OnInit } from '@angular/core';
import { User } from '../../models/user.model';
import { AuthService } from '../../services/auth.service';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../services/user.service';
import { StorageService } from '../../services/storage.service';

@Component({
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrl: './user-details.component.css'
})
export class UserDetailsComponent implements OnInit {

userId: string | null = null;
user: User = {
  fname: '',
    lname: '',
    phone:'',
    email:'',
    roles: [],
}

  @Input() viewMode = false;

  @Input() activeUser: User = {
    fname: '',
    lname: '',
    phone:'',
    roles: []
  };
  hasAdminRole = false;
  urlId = '';
  isSuccessful = false;
  updateFailed = false;
  message = '';
  errorMessage: string | null = null; // Message d'erreur

  constructor(
    private authService: AuthService,
    private route: ActivatedRoute,
    private userService: UserService,
    private router: Router,
  private storageService: StorageService) { }

    ngOnInit(): void {
      if (!this.viewMode) {
        this.message = '';
        this.activeUser = {}
        this.userId = this.route.snapshot.paramMap.get('id');
        this.getUser(this.userId)
        this.user;
      }
      
        this.userId = this.route.snapshot.paramMap.get('id'); 
        
    this.hasAdminRole = this.storageService.hasAdminRole();
      this.user;
    }
  
    getUser(id: string|null): void {
      this.authService.getUser(id)
        .subscribe({
          next: (data) => {
            this.user = data;
            console.log(data);
          },
          error: (e) => console.error(e)
        });
    }

    updateUser(profileForm:any): void {
      this.message = '';
  if (profileForm.valid) {
    this.userService.update(this.user)
        .subscribe({
          next: (res) => {
            console.log(res);
            this.isSuccessful = true;
            this.updateFailed = false;
            this.message = 'Le profile a été mis à jour. Vous allez être redirigé vers votre profile...';
            this.errorMessage = null; // Effacer le message d'erreur
            setTimeout(() => {this.router.navigate(['/profile'])},2000);
          },
          error: err => {
            this.errorMessage = err.error.message;
            this.message = ''; // Effacer le message de succès
            this.updateFailed = true;
          }
        });
  } else {
    console.log('le formulaire n\'est pas valide')
  }
      
    }

    
  deleteUser(): void {
    const confirmation = window.confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?');
    if (confirmation) {
    this.userService.delete(this.activeUser.id)
      .subscribe({
        next: (res) => {
          console.log(res);
          window.location.reload();
        },
        error: (e) => console.error(e)
      });
    } else {
      console.log('La suppression a été annulée.')
    }
  }
  }
