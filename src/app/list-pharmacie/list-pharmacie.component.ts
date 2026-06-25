import { Component, OnInit } from '@angular/core';
import { Pharmacie } from '../Entity/pharmacie.Entity';
import { CrudService } from '../service/crud.service';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-list-pharmacie',
  templateUrl: './list-pharmacie.component.html',
  styleUrls: ['./list-pharmacie.component.css']
})
export class ListPharmacieComponent implements OnInit {

  listePharmacie: Pharmacie[] = [];
 

  constructor(private service: CrudService, private router: Router) {}

  ngOnInit(): void {
  
    
    this.getAllPharmacies();
  }

  getAllPharmacies() {
    this.service.getPharmacie()
      .subscribe(data => {
        this.listePharmacie = data;
        console.log(this.listePharmacie);
      });
  }

  DeletePharmacie(pharmacie: Pharmacie) {
    if (confirm("Voulez-vous supprimer cette pharmacie ?")) {
      this.service.onDeletePharmacie(pharmacie.id!)
        .subscribe(() => {
          this.getAllPharmacies();
        });
    }
  }
   updatePharmacieEtat(pharmacie: Pharmacie): void {
      const newEtat = !pharmacie.etat;
      const message = newEtat ? 'activer' : 'désactiver';
  
      Swal.fire({
        title: 'Êtes-vous sûr ?',
        text: `Voulez-vous vraiment ${message} la pharmacie "${pharmacie.nom}" ?`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: newEtat ? '#28a745' : '#d33',
        cancelButtonColor: '#3085d6',
        confirmButtonText: `Oui, ${message}`,
        cancelButtonText: 'Annuler'
      }).then((result) => {
        if (result.isConfirmed) {
          pharmacie.etat = newEtat;
          this.service.updatePharmacieEtat(pharmacie.id, pharmacie).subscribe({
            next: () => {
              Swal.fire({
                icon: 'success',
                title: 'Succès !',
                text:` La pharmacie a été ${message} avec succès.`,
                timer: 2000,
                showConfirmButton: false
              });
            },
            error: (err) => {
              console.error('Erreur lors de la mise à jour:', err);
              pharmacie.etat = !newEtat; // Revert the change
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