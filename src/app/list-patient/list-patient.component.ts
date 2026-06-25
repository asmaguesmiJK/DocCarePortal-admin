import { Component } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { Patient } from '../Entity/patient.Entity';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-list-patient',
  templateUrl: './list-patient.component.html',
  styleUrls: ['./list-patient.component.css']
})
export class ListPatientComponent {

  listePatient: Patient[] = [];
  

  constructor(private service: CrudService, private router: Router) {}

  ngOnInit(): void {
   
    this.chargerPatients();
  }

  chargerPatients() {
    this.service.getPatient().subscribe({
      next: (patients: Patient[]) => {
        this.listePatient = patients;
      },
      error: (err: any) => {
        console.error('Erreur lors du chargement des patients:', err);
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: 'Impossible de charger la liste des patients'
        });
      }
    });
  }

  DeletePatient(patient: Patient) {

    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: `Voulez-vous vraiment supprimer le patient "${patient.nom} ${patient.prenom}" ?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.service.onDeletePatient(patient.id).subscribe({
          next: () => {
            this.listePatient = this.listePatient.filter(p => p.id !== patient.id);
            Swal.fire({
              icon: 'success',
              title: 'Supprimé !',
              text: 'Le patient a été supprimé avec succès.',
              timer: 2000,
              showConfirmButton: false
            });
          },
          error: (err: any) => {
            console.error('Erreur lors de la suppression:', err);
            Swal.fire({
              icon: 'error',
              title: 'Erreur',
              text: 'Une erreur est survenue lors de la suppression du patient.'
            });
          }
        });
      }
    });
  }
}
