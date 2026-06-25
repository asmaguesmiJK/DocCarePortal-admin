import { Component } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { Laboratoire } from '../Entity/laboratoire.Entity';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-list-laboratoire',
  templateUrl: './list-laboratoire.component.html',
  styleUrls: ['./list-laboratoire.component.css']
})
export class ListLaboratoireComponent {
  listeLaboratoire: Laboratoire[] = [];

  constructor(private service: CrudService, private router: Router) {}

  ngOnInit(): void {
    this.chargerLaboratoires();
  }

  chargerLaboratoires() {
    this.service.getLaboratoire().subscribe({
      next: (labos: Laboratoire[]) => this.listeLaboratoire = labos,
      error: (err) => Swal.fire({ icon: 'error', title: 'Erreur', text: 'Impossible de charger la liste des laboratoires' })
    });
  }

  DeleteLaboratoire(labo: Laboratoire) {
    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: `Voulez-vous vraiment supprimer le laboratoire "${labo.nom}" ?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.service.onDeleteLaboratoire(labo.id).subscribe({
          next: () => {
            this.listeLaboratoire = this.listeLaboratoire.filter(l => l.id !== labo.id);
            Swal.fire({ icon: 'success', title: 'Supprimé !', text: 'Laboratoire supprimé avec succès', timer: 2000, showConfirmButton: false });
          },
          error: () => Swal.fire({ icon: 'error', title: 'Erreur', text: 'Erreur lors de la suppression' })
        });
      }
    });
  }
  updateEtatLaboratoire(labo: Laboratoire): void {

  const newEtat = !labo.etat;
  const action = newEtat ? 'activer' : 'désactiver';

  Swal.fire({
    title: 'Confirmation',
    text: `Voulez-vous vraiment ${action} ce laboratoire ?`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: newEtat ? '#28a745' : '#d33',
    cancelButtonColor: '#3085d6',
    confirmButtonText: `Oui, ${action}`
  }).then((result) => {

    if (result.isConfirmed) {

      labo.etat = newEtat;

      this.service.updateEtatLaboratoire(labo.id, labo).subscribe({
        next: () => {
          Swal.fire({
            icon: 'success',
            title: 'Succès',
            text: `Laboratoire ${action} avec succès`,
            timer: 2000,
            showConfirmButton: false
          });
        },
        error: (err) => {
          labo.etat = !newEtat; // rollback
          Swal.fire({
            icon: 'error',
            title: 'Erreur',
            text: 'Erreur lors de la mise à jour'
          });
        }
      });

    }
  });
}
}