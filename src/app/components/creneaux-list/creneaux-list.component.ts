import { Component, Input, OnInit } from '@angular/core';
import { Creneaux } from '../../models/creneaux.model';
import { CreneauService } from '../../services/creneau.service';
import { StorageService } from '../../services/storage.service';
import { User } from '../../models/user.model';
import { __core_private_testing_placeholder__ } from '@angular/core/testing';
import { Observable } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
import { of } from 'rxjs';  // Import de 'of' pour renvoyer une valeur par défaut en cas d'erreur
import { forkJoin } from 'rxjs';
import { UserService } from '../../services/user.service';
import { NgForm } from '@angular/forms';


@Component({
  selector: 'app-creneaux-list',
  templateUrl: './creneaux-list.component.html',
  styleUrl: './creneaux-list.component.css'
})
export class CreneauxListComponent implements OnInit{

  creneaux : Creneaux[] = [];
  creneau: Creneaux = {};
  currentCreneau: Creneaux = {};
  currentIndex = -1;
  horaire = '';
  jour = '';
  categorie = '';
  isLoggedIn = false;
  hasAdminOrGestionnaireRole = false;
  hasAdminRole = false;
  loggedInUser: User = {}
 // inscriptions = this.getInscriptionsByUser(this.storageService.getUser().id);
  isLoggedInUserSignedUp2 = false;
  count = 0
  inscriptionExists = false;
  isGateauFormVisible: boolean = false;
  isGestionGateauVisible: boolean = false;
  gateau = 0;
  users?: User[];
  message = '';
  updateFailed = false;
  updateSuccessful = false;
  

  
  constructor(private creneauService: CreneauService, private storageService: StorageService, private userService: UserService) { }

  ngOnInit(): void {
   // this.retrieveCreneauxWithUserStatus();

    this.isLoggedIn = this.storageService.isLoggedIn();
    this.hasAdminOrGestionnaireRole = this.storageService.hasGestionnaireOrAdminRole();
    this.hasAdminRole = this.storageService.hasAdminRole();
    this.loggedInUser = this.storageService.getUser();
    if (this.isLoggedIn) {
      if (this.hasAdminOrGestionnaireRole) {
        this.retrieveGateaux();
        this.retrieveCreneaux();
      } else {
        this.retrieveCreneauxWithUserStatus();
        this.getGateau();
      }
    } else {
      this.retrieveCreneauxWithoutPrivateInfo()
    }
  } 

retrieveCreneauxWithUserStatus() : void {
  this.creneauService.getCreneauxWithUserStatus()
    .subscribe({
      next: (data) => {
        this.creneaux = data;
        console.log(data)
      },
      error: (e) =>console.error(e)
      })
    }


  retrieveCreneaux(): void {
    this.creneauService.getAll()
      .subscribe({
        next: (data) =>{
          this.creneaux = data;
          console.log(this.creneaux)
        },
        error: (e) =>console.error(e)
      });
  }

  retrieveCreneauxWithoutPrivateInfo(): void {
    this.creneauService.getAllWithoutPrivateInfo()
      .subscribe({
        next: (data) =>{
          this.creneaux = data;
          console.log(this.creneaux)
        },
        error: (e) =>console.error(e)
      });
  }


  refreshList():void {
    this.retrieveCreneaux();
    this.currentCreneau = {};
    this.currentIndex = -1;
  }

  setActiveCreneau(creneau: Creneaux, index: number): void {
    this.currentCreneau = creneau;
    this.currentIndex = index;
  }

  removeAllCreneaux(): void {
    const confirmation = window.confirm('Êtes-vous sûr de vouloir supprimer tous les créneaux ?');
    if (confirmation) {
          this.creneauService.deleteAll()
      .subscribe({
        next: (res) => {
          console.log(res);
          this.refreshList();
        },
        error: (e) => console.error(e)
      });
    } else {
      console.log('Erreur lors de la suppression.')
    }

  }



  saveInscription(creneauId: any): void {
    const data = {
      userId: this.storageService.getUser().id,
      creneauId
    }
    console.log(data);
  
    this.creneauService.signUpAtCreneau(data)
      .subscribe({
        next: (res) => {
          console.log(res);
          this.retrieveCreneauxWithUserStatus()
        },
        error: (e) => console.error(e)
      });

      
  }

  removeInscription(userId: any, creneauId: any): void {
      userId: this.storageService.getUser().id,
      creneauId
  
    this.creneauService.removeSignUpAtCreneau(userId, creneauId)
      .subscribe({
        next: (res) => {
          console.log(res);
          this.retrieveCreneauxWithUserStatus()
        },
        error: (e) => console.error(e)
      });
  }


  getUsersByCreneau(creneauId:any) : any {
    this.creneauService.get(creneauId)
      .subscribe({
        next: (data) => {
          this.creneau.users = data.users;
          console.log(this.creneau.users);
        },
        error: (e) => console.error(e)
      })
  }

  updateGateau(form: NgForm): void {
    if (form.valid) {
      this.gateau = form.value.gateau
      this.userService.updateGateau(this.loggedInUser)
        .subscribe({
          next: (res) => {
            console.log(res);
            this.getGateau();
            this.isGateauFormVisible = false;
            this.updateSuccessful = true;
            this.updateFailed = false;
          },
          error: err => {
            this.message = err.error.message;
            this.updateFailed = true;
          }
        });
    } else {
      // Tu peux aussi afficher un message d'erreur si le formulaire est invalide
      console.log('Form is invalid');
    }
  }

  getGateau(): void {
    this.userService.get(this.loggedInUser.id)
      .subscribe({
        next: (data) => {
          console.log(data.gateau);
          if (data.gateau) {
            if(data.gateau >= 1) {
            this.gateau = data.gateau;
            } else {
              this.gateau = 0
            }
          } else {
            this.gateau = 0
          }
        },
        error: (e) => console.error(e)
      });
  }

  toggleGateauForm(): void {
    this.isGateauFormVisible = !this.isGateauFormVisible;
  }

  toggleGestionGateau(): void {
    this.isGestionGateauVisible = !this.isGestionGateauVisible;
  }

  retrieveGateaux(): void {
    this.userService.getAll()
      .subscribe({
        next: (data) =>{
          this.users = data;
          console.log(data);
        },
        error: (e) =>console.error(e)
      });
  }
}
