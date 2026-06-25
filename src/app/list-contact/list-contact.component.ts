import { Component } from '@angular/core';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { Contact } from '../Entity/contact.Entity';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-list-contact',
  templateUrl: './list-contact.component.html',
  styleUrls: ['./list-contact.component.css']
})
export class ListContactComponent {

  listeContacts: Contact[] = [];
  role!: string;

  constructor(private service: CrudService, private router: Router) {}

  ngOnInit(): void {
    this.chargerContacts();
  }

  chargerContacts() {
    this.service.getContacts().subscribe({
      next: (contacts) => {
        this.listeContacts = contacts;
      },
      error: (err) => {
        console.error('Erreur lors du chargement des contacts:', err);
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: 'Impossible de charger la liste des contacts. Veuillez réessayer plus tard.'
        });
      }
    });
  }

  DeleteContact(contact: Contact): void {

    Swal.fire({
      title: 'Êtes-vous sûr ?',
      text: `Voulez-vous vraiment supprimer "${contact.nom}" ?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
      confirmButtonText: 'Oui, supprimer',
      cancelButtonText: 'Annuler'
    }).then((result) => {

      if (result.isConfirmed && contact.id) {

        this.service.onDeleteContact(contact.id).subscribe({

          next: () => {

            this.listeContacts = this.listeContacts.filter(
              e => e.id !== contact.id
            );

            Swal.fire({
              icon: 'success',
              title: 'Supprimé !',
              text: 'Le contact a été supprimé avec succès.',
              timer: 2000,
              showConfirmButton: false
            });

          },

          error: (err) => {
            console.error('Erreur suppression:', err);

            Swal.fire({
              icon: 'error',
              title: 'Erreur',
              text: 'Une erreur est survenue lors de la suppression.'
            });
          }

        });

      }

    });

  }

}