import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Creneaux } from '../models/creneaux.model';
import { environment } from '../../environments/environment';

const baseUrl = environment.apiUrl +'api/creneau';
const inscriptionUrl = environment.apiUrl +'api/inscription';
const token = localStorage.getItem('authToken');
const headers = new HttpHeaders ({ 
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}` })

@Injectable({
  providedIn: 'root'
})
export class CreneauService {

  constructor(private http: HttpClient) { }

getAll(): Observable<Creneaux[]> {
  return this.http.get<Creneaux[]>(baseUrl, {
    headers: headers,
    withCredentials: false, // Inclure les cookies dans la requête
  });
}

getAllWithoutPrivateInfo(): Observable<Creneaux[]> {
  return this.http.get<Creneaux[]>(`${baseUrl}/confidential`, {
    headers: headers,
    withCredentials: false, // Inclure les cookies dans la requête
  });
}

get(id: any): Observable<Creneaux> {
  return this.http.get(`${baseUrl}/${id}`, {
    headers: headers,
    withCredentials: false, // Inclure les cookies dans la requête
  });
}

create(data: any): Observable<any> {
  return this.http.post(baseUrl, data, {
    headers: headers,
    withCredentials: false, // Inclure les cookies dans la requête
  });
}

update(id: any, data: any): Observable<any> {
  return this.http.put(`${baseUrl}/${id}`, data, {
    headers: headers,
    withCredentials: false, // Inclure les cookies dans la requête
  });
}

delete(id: any): Observable<any> {
  return this.http.delete(`${baseUrl}/${id}`, {
    headers: headers,
    withCredentials: false, // Inclure les cookies dans la requête
  });
}

deleteAll(): Observable<any> {
  return this.http.delete(baseUrl, {
    headers: headers,
    withCredentials: false, // Inclure les cookies dans la requête
  });
}

signUpAtCreneau(data: any): Observable<any> {
  return this.http.post(inscriptionUrl, data, {
    headers: headers,
    withCredentials: false, // Inclure les cookies dans la requête
  });
}

removeSignUpAtCreneau(userId: any, creneauId: any): Observable<any> {
  return this.http.delete(`${inscriptionUrl}/${userId}/${creneauId}`, {
    headers: headers,
    withCredentials: false, // Inclure les cookies dans la requête
  });
}

getInscriptionsByUser (userId: any): Observable<any> {
  return this.http.get(`${inscriptionUrl}/user/${userId}`, {
    headers: headers,
    withCredentials: false, // Inclure les cookies dans la requête
  });
}

checkInscription(creneauId: any):Observable<any> {
  return this.http.get(`${inscriptionUrl}/self/${creneauId}`, {
    headers: headers,
    withCredentials: false, // Inclure les cookies dans la requête
  });
}

getCreneauxWithUserStatus():Observable<Creneaux[]> {
  return this.http.get<Creneaux[]>(`${inscriptionUrl}/user`, {
    headers: headers,
    withCredentials: false, // Inclure les cookies dans la requête
  })
}

getCategories():Observable<any> {
  return this.http.get(`${baseUrl}/categories`, {
    headers: headers,
    withCredentials: false, // Inclure les cookies dans la requête
  })
}

}
