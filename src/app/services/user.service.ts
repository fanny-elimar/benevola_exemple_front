import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../models/user.model';
import { environment } from '../../environments/environment';

const baseUrl = environment.apiUrl +'api';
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
export class UserService {

  constructor(private http: HttpClient) { }

  getAll(): Observable<User[]> {
    return this.http.get<User[]>(`${baseUrl}/auth`, httpOptions);
  }
  
  get(id: any): Observable<User> {
    return this.http.get(`${baseUrl}/auth/${id}`, httpOptions);
  }

  delete(id: any): Observable<User> {
    return this.http.delete(`${baseUrl}/auth/${id}`, httpOptions);
  }
  /*
  create(data: any): Observable<any> {
    return this.http.post(baseUrl, data);
  }
  
  */update(data: any): Observable<any> {
    return this.http.put(`${baseUrl}/auth/profile`, data, httpOptions);
  }/*
  
  delete(id: any): Observable<any> {
    return this.http.delete(`${baseUrl}/${id}`);
  }
  
  deleteAll(): Observable<any> {
    return this.http.delete(baseUrl);
  }

    updateGateau(data: any): Observable<any> {
      return this.http.put(`${baseUrl}/auth/profile`, data);
    }
*/
updateGateau(data: any): Observable<any> {
  return this.http.put(`${baseUrl}/auth/gateau`, data, httpOptions);
}
}
