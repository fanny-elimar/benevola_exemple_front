import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../models/user.model';

const USER_KEY = 'auth-user';

@Injectable({
  providedIn: 'root'
})
export class StorageService {

  constructor() { }

  clean(): void {
    window.sessionStorage.clear();
    window.localStorage.removeItem('authToken');
    window.sessionStorage.removeItem(USER_KEY);
    
  }

  public saveUser(user: any):void {
    window.sessionStorage.removeItem(USER_KEY);
    window.sessionStorage.setItem(USER_KEY, JSON.stringify(user));
  }

  public getUser(): any {
    const user = window.sessionStorage.getItem(USER_KEY);
    if (user) {
      return JSON.parse(user);
    }
    return {};
  }

  public isLoggedIn(): boolean {
    const user = window.sessionStorage.getItem(USER_KEY);
    if (user) {
      return true;
    }
    return false;
  }

  public hasAdminRole(): boolean {
    const user = this.getUser();
    if (user) {
      const roles = user.roles;
      if (roles) {
        if (roles.includes('ROLE_ADMIN')) {
        return true;
      }
      }
    }
    return false;
  }

  public hasGestionnaireRole(): boolean {
    const user = this.getUser();
    if (user) {
      const roles = user.roles;
      if (roles) {
        if (roles.includes('ROLE_GESTIONNAIRE')) {
          return true;
        }
      }
    }
    return false;
  }

  public hasGestionnaireOrAdminRole(): boolean {
    const user = this.getUser();
    if (user) {
      const roles = user.roles;
      if  (roles) {
        if (roles.includes('ROLE_GESTIONNAIRE') || roles.includes('ROLE_ADMIN')) {
        return true;
      }
      }
    }
    return false;
  }
}
