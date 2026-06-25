import { Component } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import Swal from 'sweetalert2';
import { Pharmacie } from '../Entity/pharmacie.Entity';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-modifier-pharmacie',
  templateUrl: './modifier-pharmacie.component.html',
  styleUrls: ['./modifier-pharmacie.component.css']
})
export class ModifierPharmacieComponent {

  id: number;
  pharmacieForm: FormGroup;

  constructor(
    private services: CrudService,
    private router: Router,
    private fb: FormBuilder,
    private rout: ActivatedRoute
  ) {
    this.pharmacieForm = this.fb.group({
      nom: new FormControl('', [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern("^[a-zA-ZÀ-ÿ\\s'-]+$")
      ]),
      adresse: new FormControl('', [
        Validators.required,
        Validators.minLength(5)
      ]),
      telephone: new FormControl('', [
        Validators.required,
        Validators.pattern("^[0-9]{8}$")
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

  get nom() { return this.pharmacieForm.get('nom'); }
  get adresse() { return this.pharmacieForm.get('adresse'); }
  get telephone() { return this.pharmacieForm.get('telephone'); }
  get email() { return this.pharmacieForm.get('email'); }
  get mdp() { return this.pharmacieForm.get('mdp'); }

  ngOnInit(): void {
    this.id = this.rout.snapshot.params['id'];
    console.log('ID chargé:', this.id);

    this.services.findPharmacieById(this.id).subscribe({
      next: (result) => {
        this.pharmacieForm.patchValue({
          nom: result.nom,
          adresse: result.adresse,
          telephone: result.telephone,
          email: result.email,
          mdp: result.mdp
        });
      },
      error: () => {
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: 'Impossible de charger les informations de la pharmacie'
        });
      }
    });
  }

  updatePharmacie() {
    console.log('ID:', this.id);
    console.log('URL:', `http://localhost:8081/api/pharmacie/${this.id}`);
    console.log('Data:', this.pharmacieForm.value);

    if (this.pharmacieForm.invalid) {
      let errorMessages: string[] = [];
      Object.keys(this.pharmacieForm.controls).forEach(key => {
        const control = this.pharmacieForm.get(key);
        if (control?.invalid) {
          errorMessages.push(`Champ invalide : ${key}`);
        }
      });
      Swal.fire({
        icon: 'error',
        title: 'Champs invalides',
        html: errorMessages.join('<br>'),
        showConfirmButton: true
      });
      return;
    }

    const data = this.pharmacieForm.value;

    const pharmacie = new Pharmacie(
      this.id,
      data.nom,
      data.adresse,
      data.telephone,
      data.email,
      data.mdp
    );

    this.services.updatePharmacie(this.id, pharmacie).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Succès',
          text: 'Pharmacie modifiée avec succès !',
          timer: 2000,
          showConfirmButton: false
        }).then(() => {
          this.router.navigate(['/listresponsablepharmacie']);
        });
      },
      error: () => {
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: 'Une erreur est survenue lors de la modification'
        });
      }
    });
  }

  goToList() {
    this.router.navigate(['/listresponsablepharmacie']);
  }
}