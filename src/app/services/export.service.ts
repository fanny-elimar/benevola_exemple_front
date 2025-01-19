import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ExportService {

  constructor() { }

// Fonction pour convertir les utilisateurs en CSV
convertToCSV(users: any[], creneauJour?: string, creneauHoraire?: string, creneauType?: string): string {
  const now = new Date();
  const dateStr = now.toLocaleDateString(); // Ex : "19/01/2025"
  const timeStr = now.toLocaleTimeString(); // Ex : "14:35:10"
  const dateTimeStr = `${dateStr} ${timeStr}`; // Combine la date et l'heure
  const header = ['Email',creneauJour,creneauHoraire,creneauType, `Inscriptions au ${dateTimeStr}`];  // Entêtes du CSV
  const rows = users.map(user => [user.email]);  // On suppose que chaque utilisateur a une propriété 'email'

  let csvContent = 'data:text/csv;charset=utf-8,';
  csvContent += header.join(' - ') + '\r\n';  // Ajouter l'entête
  rows.forEach(row => {
    csvContent += row.join(',') + '\r\n';  // Ajouter chaque ligne
  });

  return csvContent;
}

// Fonction pour lancer le téléchargement du fichier CSV
downloadCSV(csvData: string, filename: string = 'emails.csv'): void {
  const encodedUri = encodeURI(csvData);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', filename);
  document.body.appendChild(link); // Nécessaire pour Firefox
  link.click();  // Télécharger le fichier
}

// Fonction pour exporter les utilisateurs vers un fichier CSV
exportUsersToCSV(users: any[], creneauJour?: string, creneauHoraire?: string, creneauType?: string): void {
  const csvData = this.convertToCSV(users,creneauJour,creneauHoraire,creneauType);
  this.downloadCSV(csvData);
}
}
