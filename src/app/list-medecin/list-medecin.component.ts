import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { Medecin } from '../Entity/medecin.Entity';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-list-medecin',
  templateUrl: './list-medecin.component.html',
  styleUrls: ['./list-medecin.component.css']
})
export class ListMedecinComponent implements OnInit {
  listeMedecin: Medecin[] = [];

  constructor(private service: CrudService, private router: Router) {}

  ngOnInit(): void {
    this.chargerMedecins();
  }

  chargerMedecins(): void {
    this.service.getMedecin().subscribe({
      next: (medecins: Medecin[]) => {
        console.log('DATA FROM BACKEND:', medecins);
        this.listeMedecin = medecins;
      },
      error: (err: any) => {
        console.error('ERROR:', err);
      }
    });
  }

  DeleteMedecin(medecin: Medecin): void {
    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: `Voulez-vous vraiment supprimer le médecin "${medecin.nom} ${medecin.prenom}" ?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.service.onDeleteMedecin(medecin.id!).subscribe({
          next: () => {
            this.listeMedecin = this.listeMedecin.filter(m => m.id !== medecin.id);
            Swal.fire({
              icon: 'success',
              title: 'Supprimé !',
              text: 'Le médecin a été supprimé avec succès.',
              timer: 2000,
              showConfirmButton: false
            });
          },
          error: (err: any) => {
            console.error('Erreur lors de la suppression:', err);
            Swal.fire({
              icon: 'error',
              title: 'Erreur',
              text: 'Une erreur est survenue lors de la suppression du médecin.'
            });
          }
        });
      }
    });
  }
  updatemedecinEtat(medcin: Medecin): void {
    const newEtat = !medcin.etat;
    const message = newEtat ? 'activer' : 'désactiver';

    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: `Voulez-vous vraiment ${message} le médecin "${medcin.nom} ${medcin.prenom}" ?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: newEtat ? '#28a745' : '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: `Oui, ${message}`,
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        medcin.etat = newEtat;
        this.service.updateEtatMedecin(medcin.id, medcin).subscribe({
          next: () => {
            Swal.fire({
              icon: 'success',
              title: 'Succès !',
              text:` Le médecin a été ${message} avec succès.`,
              timer: 2000,
              showConfirmButton: false
            });
          },
          error: (err) => {
            console.error('Erreur lors de la mise à jour:', err);
            medcin.etat = !newEtat; // Revert the change
            Swal.fire({
              icon: 'error',
              title: 'Erreur',
              text: 'Une erreur est survenue lors de la mise à jour du statut du formateur.'
            });
          }
        });
      }
    });
  }
}