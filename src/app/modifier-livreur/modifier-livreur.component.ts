import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';
import { Livreur } from '../Entity/Livreur.entity';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-modifier-livreur',
  templateUrl: './modifier-livreur.component.html',
  styleUrls: ['./modifier-livreur.component.css']
})
export class ModifierLivreurComponent implements OnInit {

  livreurForm: FormGroup;
  livreurId!: number;

  constructor(
    private services: CrudService,
    private router: Router,
    private route: ActivatedRoute,
    private fb: FormBuilder
  ) {
    this.livreurForm = this.fb.group({
      nom: new FormControl('', [
        Validators.required,
        Validators.minLength(2),
        Validators.pattern("^[a-zA-ZÀ-ÿ\\s'-]+$")
      ]),
      prenom: new FormControl('', [
        Validators.required,
        Validators.minLength(2),
        Validators.pattern("^[a-zA-ZÀ-ÿ\\s'-]+$")
      ]),
      email: new FormControl('', [
        Validators.required,
        Validators.pattern('^[a-zA-Z0-9._%+-]+@gmail\\.com$')
      ]),
      password: new FormControl('', [
        Validators.minLength(3),
        Validators.pattern('^[a-zA-Z0-9]+$')
      ]),
      telephone: new FormControl('', [
        Validators.required,
        Validators.pattern('^[0-9]{8}$')
      ]),
      adresse: new FormControl('', [
        Validators.required,
        Validators.minLength(5)
      ])
    });
  }

  ngOnInit(): void {
    this.livreurId = this.route.snapshot.params['id'];
    this.services.getLivreurById(this.livreurId).subscribe({
      next: (livreur: Livreur) => {
        this.livreurForm.patchValue({
          nom: livreur.nom,
          prenom: livreur.prenom,
          email: livreur.email,
          password: '',           // ne pas pré-remplir le mot de passe
          telephone: livreur.telephone,
          adresse: livreur.adresse
        });
      },
      error: (err) => {
        console.error('Erreur chargement livreur:', err);
      }
    });
  }

  get nom() { return this.livreurForm.get('nom'); }
  get prenom() { return this.livreurForm.get('prenom'); }
  get email() { return this.livreurForm.get('email'); }
  get password() { return this.livreurForm.get('password'); }
  get telephone() { return this.livreurForm.get('telephone'); }
  get adresse() { return this.livreurForm.get('adresse'); }

  getErrorMessage(control: any, fieldName: string): string {
    if (control.hasError('required')) return `Le champ ${fieldName} est obligatoire`;
    if (control.hasError('minlength'))
      return `Le champ ${fieldName} doit contenir au moins ${control.errors.minlength.requiredLength} caractères`;
    if (control.hasError('pattern')) {
      switch (fieldName) {
        case 'nom':
        case 'prenom': return 'Seuls les caractères alphabétiques sont autorisés';
        case 'email': return "L'email doit se terminer par @gmail.com";
        case 'password': return 'Le mot de passe doit contenir uniquement des caractères alphanumériques';
        case 'telephone': return 'Le téléphone doit contenir 8 chiffres';
        default: return 'Format invalide';
      }
    }
    return '';
  }

 updateLivreur() {
  if (this.livreurForm.invalid) { return; }

  const data = this.livreurForm.value;

  const livreur = {
    id: this.livreurId,        // ← OBLIGATOIRE
    nom: data.nom,
    prenom: data.prenom,
    email: data.email,
    password: data.password ?? '',
    telephone: data.telephone,
    adresse: data.adresse
  };

  this.services.updateLivreur(this.livreurId, livreur).subscribe({
    next: () => {
      Swal.fire({
        icon: 'success',
        title: 'Succès',
        text: 'Livreur modifié avec succès !',
        timer: 2000,
        showConfirmButton: false
      }).then(() => this.router.navigate(['/listlivreurs']));
    },
    error: (err) => {
      Swal.fire({
        icon: 'error',
        title: 'Erreur',
        text: err?.error?.message || "Erreur lors de la modification"
      });
    }
  });
}

  goToList() {
    this.router.navigate(['/listlivreurs']);
  }
}