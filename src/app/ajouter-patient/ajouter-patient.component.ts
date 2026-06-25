import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { Patient } from '../Entity/patient.Entity';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-ajouter-patient',
  templateUrl: './ajouter-patient.component.html',
  styleUrls: ['./ajouter-patient.component.css']
})
export class AjouterPatientComponent implements OnInit {

  patientForm!: FormGroup;
  messageCommande: string = '';

  constructor(
    private services: CrudService,
    private router: Router,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {

    this.patientForm = this.fb.group({
      nom: new FormControl('', [
        Validators.required,
        Validators.minLength(2),
        Validators.pattern("^[a-zA-ZÀ-ÿ\\s'-]+$")
      ]),

      prenom: new FormControl('', [
        Validators.required,
        Validators.pattern("^[a-zA-ZÀ-ÿ\\s'-]+$")
      ]),

      age: new FormControl('', [
        Validators.required,
        Validators.min(1)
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
      ])
    });
  }

  get nom() { return this.patientForm.get('nom'); }
  get prenom() { return this.patientForm.get('prenom'); }
  get email() { return this.patientForm.get('email'); }
  get mdp() { return this.patientForm.get('mdp'); }
  get age() { return this.patientForm.get('age'); }
  get telephone() { return this.patientForm.get('telephone'); }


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
        case 'prenom':
          return 'Seuls les caractères alphabétiques sont autorisés';

        case 'email':
          return "L'email doit se terminer par @gmail.com";

        case 'mdp':
          return 'Le mot de passe doit contenir uniquement des caractères alphanumériques';

        case 'telephone':
          return 'Le numéro doit contenir entre 8 et 15 chiffres';

        default:
          return 'Format invalide';
      }
    }

    return '';
  }


  addNewPatient() {

    if (this.patientForm.invalid) {

      Object.keys(this.patientForm.controls).forEach(key => {

        const control = this.patientForm.get(key);

        if (control?.invalid) {
          Swal.fire({
            icon: 'error',
            title: 'Champ invalide',
            text: this.getErrorMessage(control, key)
          });
        }

      });

      return;
    }

    const data = this.patientForm.value;

    const patient = new Patient(
      undefined,
      data.nom,
      data.prenom,
      data.email,
      data.mdp,
      data.age,
      data.telephone
    );


 // ajouter-patient.component.ts

this.services.addPatient(patient).subscribe({
  next: () => {
    Swal.fire({
      icon: 'success',
      title: 'Succès',
      text: 'Patient ajouté avec succès !',
      timer: 2000,
      showConfirmButton: false
    }).then(() => {
      this.router.navigate(['/listresponsablepatients']).then(() => {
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

  }

}