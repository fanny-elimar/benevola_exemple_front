import { Component, Input, OnInit } from '@angular/core';
import { User } from '../../models/user.model';
import { AuthService } from '../../services/auth.service';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../services/user.service';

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

  urlId = '';

  message = '';

  constructor(
    private authService: AuthService,
    private route: ActivatedRoute,
    private userService: UserService,
    private router: Router) { }

    ngOnInit(): void {
      if (!this.viewMode) {
        this.message = '';
        this.activeUser = {}
        this.userId = this.route.snapshot.paramMap.get('id');
        this.getUser(this.userId)
        this.user;
      }
      
        this.userId = this.route.snapshot.paramMap.get('id'); 
        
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

    updateUser(): void {
      this.message = '';
  
      this.userService.update(this.user)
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
