import { Component, Input, OnInit } from '@angular/core';
import { Creneaux } from '../../models/creneaux.model';
import { CreneauService } from '../../services/creneau.service';
import { ActivatedRoute, Router } from '@angular/router';
import { User } from '../../models/user.model';
import { StorageService } from '../../services/storage.service';
import { PrintService } from '../../services/print.service';
import { ExportService } from '../../services/export.service';

@Component({
  selector: 'app-creneau-details',
  templateUrl: './creneau-details.component.html',
  styleUrl: './creneau-details.component.css'
})
export class CreneauDetailsComponent implements OnInit {

  @Input() viewMode = false;

  @Input() currentCreneau: Creneaux = {
    id: '',
    horaire: '',
    categorie: '',
    nb_de_places: 0,
    nb_de_places_restantes: 0,
    jour: '',
    users: [],
  };

isLoggedIn = false;
hasAdminRole = false;
hasAdminOrGestionnaireRole = false;
categories = [];
isLoading = true; // Variable pour vérifier si on attend les données

  message = '';

  constructor(
    private creneauService: CreneauService,
    private route: ActivatedRoute,
    private router: Router,
    private storageService: StorageService,
    public printService: PrintService,
    private exportService: ExportService ) { }

  ngOnInit(): void {
    if (!this.viewMode) {
      this.message = '';
      this.getCreneau(this.route.snapshot.params["id"]);
      this.isLoggedIn = this.storageService.isLoggedIn();

    this.hasAdminRole = this.storageService.hasAdminRole();
    this.hasAdminOrGestionnaireRole = this.storageService.hasGestionnaireOrAdminRole();
    console.log(this.isLoggedIn);
    console.log(this.hasAdminRole);
    }       this.isLoggedIn = this.storageService.isLoggedIn();
    this.hasAdminRole = this.storageService.hasAdminRole();
    this.hasAdminOrGestionnaireRole = this.storageService.hasGestionnaireOrAdminRole();
    this.getCategories();
    console.log(this.isLoggedIn);
    console.log(this.hasAdminRole);
  }

  onPrint(creneauId:any) {
    //const creneauId = ['11', '12'];
    this.printService
      .printDocument('print-creneaux', creneauId);
  }

  onPrintWithoutInfo(creneauId:any) {
    //const creneauId = ['11', '12'];
    this.printService
      .printDocument('print-creneaux-sans-info', creneauId);
  }

  exportToCSV(creneauUsers:any,creneauJour?: string, creneauHoraire?: string, creneauType?: string) : void {
    //const creneauId = ['11', '12'];
    this.exportService
      .exportUsersToCSV(creneauUsers,creneauJour, creneauHoraire, creneauType);
  }

  getCreneau(id: string): void {
    this.creneauService.get(id)
      .subscribe({
        next: (data) => {
          if (data) {
            this.currentCreneau = data;
            console.log(data);
          } else {
            this.message = 'Ce créneau n\'existe pas';
          }
          this.isLoading = false;
        },
        error: (e) => {
          this.message = 'Erreur lors du chargement du créneau';
          this.isLoading = false;
        }
      });
  }

  updateCreneau(): void {
    this.message = '';

    this.creneauService.update(this.currentCreneau.id, this.currentCreneau)
      .subscribe({
        next: (res) => {
          console.log(res);
          this.message = 'Le créneau a été mis à jour. Vous allez être redirigé vers la liste des créneaux...';
          setTimeout(() => {this.router.navigate(['/creneaux'])},2000);
        },
        error: (e) => console.error(e)
      });
  }

  deleteCreneau(): void {
    const confirmation = window.confirm('Êtes-vous sûr de vouloir supprimer ce créneau ?');
    if (confirmation) {
    this.creneauService.delete(this.currentCreneau.id)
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

  getCategories(): void {
    this.creneauService.getCategories()
      .subscribe({
        next: (data) => {
          console.log(data);
          this.categories = data;
        },
        error: (e) => console.error(e)
      })
  }

  

  

   

}
