import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { Livreur } from '../Entity/Livreur.entity';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-list-livreur',
  templateUrl: './list-livreur.component.html',
  styleUrls: ['./list-livreur.component.css']
})
export class ListLivreurComponent implements OnInit {
  listeLivreurs: Livreur[] = [];

  constructor(private service: CrudService, private router: Router) {}

  ngOnInit(): void {
    this.chargerLivreurs();
  }

  chargerLivreurs(): void {
    this.service.getLivreurs().subscribe({
      next: (livreurs: Livreur[]) => {
        console.log('DATA FROM BACKEND:', livreurs);
        this.listeLivreurs = livreurs;
      },
      error: (err: any) => {
        console.error('ERROR:', err);
      }
    });
  }

  deleteLivreur(livreur: Livreur): void {
    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: `Voulez-vous vraiment supprimer le livreur "${livreur.nom} ${livreur.prenom}" ?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler'
    }).then((result) => {
      if (result.isConfirmed) {
        this.service.deleteLivreur(livreur.id!).subscribe({
          next: () => {
            this.listeLivreurs = this.listeLivreurs.filter(l => l.id !== livreur.id);
            Swal.fire({
              icon: 'success',
              title: 'Supprimé !',
              text: 'Le livreur a été supprimé avec succès.',
              timer: 2000,
              showConfirmButton: false
            });
          },
          error: (err: any) => {
            console.error('Erreur lors de la suppression:', err);
            Swal.fire({
              icon: 'error',
              title: 'Erreur',
              text: 'Une erreur est survenue lors de la suppression du livreur.'
            });
          }
        });
      }
    });
  }

  // list-livreur.component.ts
updateLivreurEtat(livreur: Livreur): void {
  const newEtat = !livreur.etat;
  const message = newEtat ? 'activer' : 'désactiver';

  Swal.fire({
    title: 'Êtes-vous sûr ?',
    text: `Voulez-vous vraiment ${message} le livreur "${livreur.nom} ${livreur.prenom}" ?`,
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: newEtat ? '#28a745' : '#d33',
    cancelButtonColor: '#3085d6',
    confirmButtonText: `Oui, ${message}`,
    cancelButtonText: 'Annuler'
  }).then((result) => {
    if (result.isConfirmed) {

      // ✅ Envoyer seulement les champs nécessaires, password vide
      const payload = {
        id: livreur.id,
        nom: livreur.nom,
        prenom: livreur.prenom,
        email: livreur.email,
        telephone: livreur.telephone,
        adresse: livreur.adresse,
        statut: livreur.statut,
        etat: newEtat,
        password: ''   // ← vide = pas de re-encodage côté backend
      };

      this.service.updateEtatLivreur(livreur.id!, payload).subscribe({
        next: () => {
          livreur.etat = newEtat; // ← mettre à jour localement
          Swal.fire({
            icon: 'success',
            title: 'Succès !',
            text: `Le livreur a été ${message} avec succès.`,
            timer: 2000,
            showConfirmButton: false
          });
        },
        error: (err: any) => {
          console.error('Erreur lors de la mise à jour:', err);
          Swal.fire({
            icon: 'error',
            title: 'Erreur',
            text: err?.error?.message || 'Une erreur est survenue.'
          });
        }
      });
    }
  });
}
}