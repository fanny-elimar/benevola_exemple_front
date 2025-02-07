import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { User } from '../models/user.model';
import { environment } from '../../environments/environment';


const AUTH_API = environment.apiUrl +'api/auth/';
const token = localStorage.getItem('authToken');

const httpOptions = {
  headers: new HttpHeaders({ 
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}` }),
  withCredentials: false
};

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isLoggedInSubject = new BehaviorSubject<boolean>(false);
  public isLoggedIn$ = this.isLoggedInSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadUser();
  }

    // Vérifie si un utilisateur est connecté (exemple avec un token dans localStorage)
    loadUser(): void {
      const userToken = sessionStorage.getItem('auth-user');
      if (userToken) {
        this.isLoggedInSubject.next(true);
      } else {
        this.isLoggedInSubject.next(false);
      }
    }

  login(email: string, password: string): Observable<any> {
    return this.http.post(
      AUTH_API + 'signin',
      { email, password},
      httpOptions
    );
  }

  resetPassword(token: string, password: string): Observable<any> {
    return this.http.post(
      `${AUTH_API}reset-password/${token}`, {password}, httpOptions
    )
  }

  sendMail(email: string): Observable<any> {
    return this.http.post(
      AUTH_API + 'forgot-password', {email}, httpOptions
    )
  }

    // Méthode pour définir l'état de connexion
    setLoginStatus(isLoggedIn: boolean): void {
      this.isLoggedInSubject.next(isLoggedIn);
    }

      // Méthode pour vérifier si l'utilisateur est connecté
  isLoggedIn(): boolean {
    return this.isLoggedInSubject.getValue();
  }

  register(fname: string, lname: string, email: string, password: string, phone: string): Observable<any> {
    return this.http.post(
      AUTH_API + 'signup',
      {
        fname,
        lname,
        email,
        password,
        phone
      },
      httpOptions
    );
  }

  logout(): Observable<any> {
    return this.http.post(
      AUTH_API + 'signout', { }, httpOptions
    );
  }

  getAll(): Observable<User[]> {
    return this.http.get<User[]>(AUTH_API,httpOptions);
  }

  getUser(id: any): Observable<User> {
    return this.http.get(`${AUTH_API}${id}`,httpOptions);
  }

  getUserByToken(token: any): Observable<User> {
    return this.http.get(`${AUTH_API}reset/${token}`,httpOptions);
  }

}
