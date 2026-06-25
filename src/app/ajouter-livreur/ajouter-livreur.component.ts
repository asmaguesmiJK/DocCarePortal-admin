import { Component } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { CrudService } from '../service/crud.service';
import { Livreur } from '../Entity/Livreur.entity';

@Component({
  selector: 'app-ajouter-livreur',
  templateUrl: './ajouter-livreur.component.html',
  styleUrls: ['./ajouter-livreur.component.css']
})
export class AjouterLivreurComponent {
  livreurForm: FormGroup;

  constructor(
    private services: CrudService,
    private router: Router,
    private fb: FormBuilder
  ) {
    this.livreurForm = this.fb.group({
      nom: new FormControl('', [Validators.required, Validators.minLength(2)]),
      prenom: new FormControl('', [Validators.required, Validators.minLength(2)]),
      telephone: new FormControl('', [Validators.required, Validators.pattern('^[0-9]{8}$')]),
      adresse: new FormControl('', [Validators.required, Validators.minLength(5)]),
      email: new FormControl('', [Validators.required, Validators.pattern('^[a-zA-Z0-9._%+-]+@gmail\\.com$')]),
      password: new FormControl('', [Validators.required, Validators.minLength(3)])
    });
  }

  get nom() { return this.livreurForm.get('nom'); }
  get prenom() { return this.livreurForm.get('prenom'); }
  get telephone() { return this.livreurForm.get('telephone'); }
  get adresse() { return this.livreurForm.get('adresse'); }
  get email() { return this.livreurForm.get('email'); }
  get password() { return this.livreurForm.get('password'); }

  addNewLivreur() {
    if (this.livreurForm.invalid) {
      this.livreurForm.markAllAsTouched();
      return;
    }

    const data = this.livreurForm.value;

    const livreur = new Livreur(
      undefined,
      data.nom,
      data.prenom,
      data.email,
      data.password,
      data.telephone,
      data.adresse
    );

    this.services.addLivreur(livreur).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Succès',
          text: 'Livreur ajouté avec succès !',
          timer: 2000,
          showConfirmButton: false
        }).then(() => this.router.navigate(['/listlivreurs']));
      },
      error: (err) => {
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: err?.error?.message || "Erreur lors de l'ajout"
        });
      }
    });
  }
}