import { Component, OnInit } from '@angular/core';
import { Creneaux } from '../../models/creneaux.model';
import { CreneauService } from '../../services/creneau.service';
import { StorageService } from '../../services/storage.service';

@Component({
  selector: 'app-creneau-add',
  templateUrl: './creneau-add.component.html',
  styleUrl: './creneau-add.component.css'
})
export class CreneauAddComponent implements OnInit{

creneau: Creneaux = {
    horaire: '',
    categorie: '',
    nb_de_places: 0,
    nb_de_places_restantes: 0,
    jour: '',
};
submitted = false;
isLoggedIn = false;
hasAdminRole = false;

constructor (private creneauService : CreneauService, private storageService: StorageService) {}

ngOnInit(): void {
  this.isLoggedIn = this.storageService.isLoggedIn();

    this.hasAdminRole = this.storageService.hasAdminRole();
}

saveCreneau(): void {
  const data = {
    horaire: this.creneau.horaire,
    categorie: this.creneau.categorie,
    nb_de_places: this.creneau.nb_de_places,
    nb_de_places_restantes: this.creneau.nb_de_places,
    jour: this.creneau.jour
  }
console.log(data);
  this.creneauService.create(data)
    .subscribe({
      next: (res) => {
        console.log(res);
        this.submitted = true;
      },
      error: (e) => console.error(e)
    });
}

newCreneau() : void {
  this.submitted = false ;
  this.creneau = {
    horaire: '',
    categorie: '',
    nb_de_places: 0,
    nb_de_places_restantes: 0,
    jour: ''
  }
}
}
