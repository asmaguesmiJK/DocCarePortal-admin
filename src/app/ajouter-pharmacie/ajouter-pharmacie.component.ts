import { Component } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { Pharmacie } from '../Entity/pharmacie.Entity';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-ajouter-pharmacie',
  templateUrl: './ajouter-pharmacie.component.html',
  styleUrls: ['./ajouter-pharmacie.component.css']
})
export class AjouterPharmacieComponent {

pharmacieForm!: FormGroup;
    messageCommande: string = '';
  
    constructor(
      private services: CrudService,
      private router: Router,
      private fb: FormBuilder
    ) {
    this.pharmacieForm = this.fb.group({
      nom: new FormControl('', [
        Validators.required,
        Validators.minLength(2)
      ]),
      adresse: new FormControl('', [
        Validators.required,
        Validators.minLength(5)
      ]),
      telephone: new FormControl('', [
        Validators.required,
        Validators.pattern("^[0-9]{8,15}$")
      ]),
      email: new FormControl('', [
        Validators.required,
        Validators.pattern('^[a-zA-Z0-9._%+-]+@gmail\\.com$')
      ]),
      mdp: new FormControl('', [
        Validators.required,
        Validators.minLength(3)
      ])
    });
  }
  getErrorMessage(control: any, fieldName: string) {

    if (control.hasError('required')) {
      return `Le champ ${fieldName} est obligatoire`;
    }

    if (control.hasError('minlength')) {
      return `Le champ ${fieldName} doit contenir au moins ${control.errors.minlength.requiredLength} caractères`;
    }

    if (control.hasError('pattern')) {

      switch (fieldName) {

        case 'nom':
        case 'adresse':
          return 'Seuls les caractères alphabétiques sont autorisés';
          case 'telephone':
          return 'Le numéro doit contenir entre 8 et 15 chiffres';

        case 'email':
          return "L'email doit se terminer par @gmail.com";

        case 'mdp':
          return 'Le mot de passe doit contenir uniquement des caractères alphanumériques';

        

        default:
          return 'Format invalide';
      }
    } return '';
  }

  get nom() { return this.pharmacieForm.get('nom'); }
  get adresse() { return this.pharmacieForm.get('adresse'); }
  get telephone() { return this.pharmacieForm.get('telephone'); }
  get email() { return this.pharmacieForm.get('email'); }
  get mdp() { return this.pharmacieForm.get('mdp'); }

  addNewPharmacie() {
    if (this.pharmacieForm.invalid) {
      Object.keys(this.pharmacieForm.controls).forEach(key => {
        const control = this.pharmacieForm.get(key);
        if (control?.invalid) {
          Swal.fire('Champ invalide', `Le champ "${key}" est invalide. Erreurs: ${JSON.stringify(control.errors)}`, 'error');
        }
      });
      return;
    }

    // ✅ INSIDE the function now
    const data = this.pharmacieForm.value;

    const pharmacie = new Pharmacie(
      undefined,
      data.nom,
      data.adresse,
      data.telephone,
      data.email,
      data.mdp,
      true,
      true
    );

    this.services.addPharmacie(pharmacie).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Succès',
          text: 'Pharmacie ajoutée avec succès !',
          timer: 2000,
          showConfirmButton: false
        }).then(() => {
          this.router.navigate(['/listresponsablepharmacie']).then(() => {
            window.location.reload();
          });
        });
      },
     error: (err) => {
         console.error(err);
     
         // Extract backend message if available
         const backendMessage = err?.error?.message;
     
         Swal.fire({
           icon: 'error',
           title: 'Erreur',
           text: backendMessage || "Une erreur s'est produite lors de l'ajout du patient"
         });
       }
     });
     
  } // ✅ Ferme addNewPharmacie()
} // ✅ Ferme la classe