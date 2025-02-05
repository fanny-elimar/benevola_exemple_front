import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Creneaux } from '../models/creneaux.model';
import { environment } from '../../environments/environment';

const baseUrl = environment.apiUrl +'api/creneau';
const inscriptionUrl = environment.apiUrl +'api/inscription'

@Injectable({
  providedIn: 'root'
})
export class CreneauService {

  constructor(private http: HttpClient) { }

getAll(): Observable<Creneaux[]> {
  return this.http.get<Creneaux[]>(baseUrl);
}

getAllWithoutPrivateInfo(): Observable<Creneaux[]> {
  return this.http.get<Creneaux[]>(`${baseUrl}/confidential`);
}

get(id: any): Observable<Creneaux> {
  return this.http.get(`${baseUrl}/${id}`);
}

create(data: any): Observable<any> {
  return this.http.post(baseUrl, data);
}

update(id: any, data: any): Observable<any> {
  return this.http.put(`${baseUrl}/${id}`, data);
}

delete(id: any): Observable<any> {
  return this.http.delete(`${baseUrl}/${id}`);
}

deleteAll(): Observable<any> {
  return this.http.delete(baseUrl);
}

signUpAtCreneau(data: any): Observable<any> {
  return this.http.post(inscriptionUrl, data);
}

removeSignUpAtCreneau(userId: any, creneauId: any): Observable<any> {
  return this.http.delete(`${inscriptionUrl}/${userId}/${creneauId}`);
}

getInscriptionsByUser (userId: any): Observable<any> {
  return this.http.get(`${inscriptionUrl}/user/${userId}`);
}

checkInscription(creneauId: any):Observable<any> {
  return this.http.get(`${inscriptionUrl}/self/${creneauId}`);
}

getCreneauxWithUserStatus():Observable<Creneaux[]> {
  return this.http.get<Creneaux[]>(`${inscriptionUrl}/user`)
}

getCategories():Observable<any> {
  return this.http.get(`${baseUrl}/categories`)
}

}
