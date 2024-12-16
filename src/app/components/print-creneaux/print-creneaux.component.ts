import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PrintService } from '../../services/print.service';
import { CreneauService } from '../../services/creneau.service';
import { Creneaux } from '../../models/creneaux.model';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-print-creneaux',
  templateUrl: './print-creneaux.component.html',
  styleUrl: './print-creneaux.component.css'
})

export class PrintCreneauxComponent implements OnInit {
  creneauxIds: string[];
  creneauxDetails : Creneaux[] = [];
  creneauDetail: Creneaux = {}
  user: User = {}

  constructor(route: ActivatedRoute, private printService: PrintService, private creneauService: CreneauService) {
    this.creneauxIds = route.snapshot.params['creneauxIds']
      .split(',');
  }

  ngOnInit() {
    const observables = this.creneauxIds.map(id => this.getCreneauDetails(id));
    Promise.all(observables)
      .then(() => {
        this.printService.onDataReady(); // Appeler le service pour signaler que les données sont prêtes
      })
      .catch((error) => {
        console.error('Erreur lors de la récupération des créneaux:', error);
      });
   }

   // Fonction pour récupérer un créneau spécifique par ID
  getCreneauDetails(id: string): Promise<void> {
    return new Promise((resolve, reject) => {
      this.creneauService.get(id)
        .subscribe({
          next: (data) => {
            if (data) {
              // Ajouter le créneau à la liste des créneaux récupérés
              this.creneauxDetails.push(data);
              console.log('Détail du créneau:', data);
            }
            resolve(); // Signaler que la récupération est terminée pour cet appel
          },
          error: (e) => {
            console.error('Erreur lors de la récupération du créneau avec ID', id, ':', e);
            reject(e); // Si erreur, rejeter la promesse
          }
        });
    });
  }

}