import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';
import { Medecin } from '../Entity/medecin.Entity';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-modifier-medecin',
  templateUrl: './modifier-medecin.component.html',
  styleUrls: ['./modifier-medecin.component.css']
})
export class ModifierMedecinComponent implements OnInit {

  medecinForm: FormGroup;
  medecinId!: number;

  constructor(
    private services: CrudService,
    private router: Router,
    private route: ActivatedRoute,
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
      specialite: new FormControl('', [
        Validators.required,
        Validators.minLength(2),
        Validators.pattern("^[a-zA-ZÀ-ÿ\\s'-]+$")
      ]),
      telephone: new FormControl('', [
        Validators.required,
        Validators.pattern("^[0-9]{8,15}$")
      ])
    });
  }

  ngOnInit(): void {
    this.medecinId = this.route.snapshot.params['id'];
    this.services.findMedecinById(this.medecinId).subscribe({
      next: (medecin: Medecin) => {
        // ✅ FIX: patch each field by name — no positional confusion
        this.medecinForm.patchValue({
          nom: medecin.nom,
          prenom: medecin.prenom,
          email: medecin.email,
          mdp: medecin.mdp,
          specialite: medecin.specialite,  // ✅ mapped by name
          telephone: medecin.telephone     // ✅ mapped by name
        });
      },
      error: (err) => {
        console.error('Erreur chargement médecin:', err);
      }
    });
  }

  // Getters
  get nom() { return this.medecinForm.get('nom'); }
  get prenom() { return this.medecinForm.get('prenom'); }
  get email() { return this.medecinForm.get('email'); }
  get mdp() { return this.medecinForm.get('mdp'); }
  get specialite() { return this.medecinForm.get('specialite'); }
  get telephone() { return this.medecinForm.get('telephone'); }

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
          return 'L\'email doit se terminer par @gmail.com';
        case 'mdp':
          return 'Le mot de passe doit contenir uniquement des caractères alphanumériques';
        case 'telephone':
          return 'Le téléphone doit contenir entre 8 et 15 chiffres';
        case 'specialite':
          return 'Seuls les caractères alphabétiques sont autorisés';
        default:
          return 'Format invalide';
      }
    }
    return '';
  }

  updateMedecin() {

    if (this.medecinForm.invalid) {
      Object.keys(this.medecinForm.controls).forEach(key => {
        const control = this.medecinForm.get(key);
        if (control?.invalid) {
          const errorMessage = this.getErrorMessage(control, key);
          Swal.fire({
            icon: 'error',
            title: 'Champ invalide',
            text: errorMessage
          });
        }
      });
      return;
    }

    const data = this.medecinForm.value;

    // ✅ FIX: specialite before telephone to match Medecin(id, nom, prenom, email, mdp, specialite, telephone)
    const medecin = new Medecin(
      this.medecinId,
      data.nom,
      data.prenom,
      data.email,
      data.mdp,
      data.specialite,  // ✅ position 6 → specialite
      data.telephone    // ✅ position 7 → telephone
    );

    this.services.updateMedecin(this.medecinId, medecin).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Succès',
          text: 'Médecin modifié avec succès !',
          timer: 2000,
          showConfirmButton: false
        }).then(() => {
          this.router.navigate(['/listmedecin']);
        });
      },
      error: (err) => {
        console.error(err);
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: 'Une erreur s\'est produite lors de la modification du médecin.'
        });
      }
    });
  }
  goToList() {
    this.router.navigate(['/listmedecin']);
  }
}

