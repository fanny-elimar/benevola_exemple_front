import { Component, OnInit } from '@angular/core';
import { User } from '../../models/user.model';
import { UserService } from '../../services/user.service';
import { StorageService } from '../../services/storage.service';

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrl: './user.component.css'
})
export class UserComponent implements OnInit{

  users?: User[];
  isLoggedIn = false;
  hasAdminRole = false;
  activeUser: User = {};
  currentIndex = -1;
  fname = '';
  lname = '';
  roles = [];
  isActiveUserEmpty = true


  constructor(private userService: UserService, private storageService: StorageService) { }

  ngOnInit(): void {
    this.retrieveUsers();
    this.isActiveUserEmpty = true;
    this.isLoggedIn = this.storageService.isLoggedIn();
    this.hasAdminRole = this.storageService.hasAdminRole();
  }

  retrieveUsers(): void {
    this.userService.getAll()
      .subscribe({
        next: (data) =>{
          this.users = data;
          console.log(data);
        },
        error: (e) =>console.error(e)
      });
  }

  refreshList():void {
    this.retrieveUsers();
    this.activeUser = {};
    this.currentIndex = -1;
  }

  setActiveUser(user: User, index: number): void {
    this.activeUser = user;
    this.currentIndex = index;
    this.isActiveUserEmpty = false;
    console.log(this.isActiveUserEmpty)
    console.log(this.activeUser)
  }

}

