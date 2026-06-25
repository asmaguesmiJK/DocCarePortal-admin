import { Component } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { Medecin } from '../Entity/medecin.Entity';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-ajouter-medecin',
  templateUrl: './ajouter-medecin.component.html',
  styleUrls: ['./ajouter-medecin.component.css']
})
export class AjouterMedecinComponent {

 medecinForm: FormGroup;
    messageCommande: string = '';
 
   constructor(
   private services: CrudService,
    private router: Router,
    private fb: FormBuilder
  ) {

    this.medecinForm = this.fb.group({
      nom: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern("^[a-zA-ZÀ-ÿ\\s'-]+$")
      ]),
      prenom: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern("^[a-zA-ZÀ-ÿ\\s'-]+$")
      ]),
      email: new FormControl('', [
        Validators.required,
        Validators.pattern('^[a-zA-Z0-9._%+-]+@gmail\\.com$')
      ]),
      mdp: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern('^[a-zA-Z0-9]+$')
      ]),
      telephone: new FormControl('', [
        Validators.required,
        Validators.pattern("^[0-9]{8,15}$")
      ]),
      specialite: new FormControl('', [
        Validators.required,
        Validators.minLength(2),
        Validators.pattern("^[a-zA-ZÀ-ÿ\\s'-]+$")
      ])
    });

  }
 ngOnInit(): void {
     // Initialization code if needed
   }
 
   get nom() { return this.medecinForm.get('nom'); }
   get adresse() { return this.medecinForm.get('adresse'); }
   get telephone() { return this.medecinForm.get('telephone'); }
   get email() { return this.medecinForm.get('email'); }
   get mdp() { return this.medecinForm.get('mdp'); }
 
   getErrorMessage(control: any, fieldName: string) {
     if (control.hasError('required')) {
       return  'Le champ ${fieldName} est obligatoire';
     }
     if (control.hasError('minlength')) {
       return 'Le champ ${fieldName} doit contenir au moins ${control.errors.minlength.requiredLength} caractères';
     }
     if (control.hasError('pattern')) {
       switch(fieldName) {
         case 'nom':
         case 'prenom':
           return 'Seuls les caractères alphabétiques sont autorisés';
         case 'email':
           return 'L\'email doit se terminer par @gmail.com';
         case 'mdp':
           return 'Le mot de passe doit contenir uniquement des caractères alphanumériques';
         default:
           return 'Format invalide';
       }
     }
     return '';
   }
 
   addNewMedecin() {
  if (this.medecinForm.invalid) {
    Object.keys(this.medecinForm.controls).forEach(key => {
      const control = this.medecinForm.get(key);
      if (control?.invalid) {
        Swal.fire({ icon: 'error', title: 'Champ invalide', text: this.getErrorMessage(control, key) });
      }
    });
    return;
  }

  const data = this.medecinForm.value;

  // ✅ CORRIGÉ - ordre exact de l'entité Medecin
  const medecin = new Medecin(
    undefined,
    data.nom,
    data.prenom,      // ✅ position 3 → prenom
    data.email,       // ✅ position 4 → email
    data.mdp,         // ✅ position 5 → mdp
    data.specialite,  // ✅ position 6 → specialite
    data.telephone,    // ✅ position 7 → telephone
    true
  );

  this.services.addMedecin(medecin).subscribe({
    next: () => {
      Swal.fire({
        icon: 'success',
        title: 'Succès',
        text: 'Médecin ajouté avec succès !',
        timer: 2000,
        showConfirmButton: false
      }).then(() => {
        this.router.navigate(['/list-medecin']).then(() => {
          window.location.reload();
        });
      });
    },
    error: (err) => {
      console.error(err);
      const backendMessage = err?.error?.message;
      Swal.fire({
        icon: 'error',
        title: 'Erreur',
        text: backendMessage || "Une erreur s'est produite lors de l'ajout du médecin"
      });
    }
  });
}
 }