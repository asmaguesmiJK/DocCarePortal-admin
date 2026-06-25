import { Component } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import Swal from 'sweetalert2';
import { Laboratoire } from '../Entity/laboratoire.Entity';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-modifier-laboratoire',
  templateUrl: './modifier-laboratoire.component.html',
  styleUrls: ['./modifier-laboratoire.component.css']
})
export class ModifierLaboratoireComponent {

  id: number;
  laboratoireForm: FormGroup;

  constructor(
    private services: CrudService,
    private router: Router,
    private fb: FormBuilder,
    private rout: ActivatedRoute
  ) {
    this.laboratoireForm = this.fb.group({
      nom: new FormControl('', [
        Validators.required,
        Validators.minLength(2),
        Validators.pattern("^[a-zA-ZÀ-ÿ\\s'-]+$")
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
        Validators.minLength(3),
        Validators.pattern('^[a-zA-Z0-9]+$')
      ])
    });
  }

  get nom() { return this.laboratoireForm.get('nom'); }
  get adresse() { return this.laboratoireForm.get('adresse'); }
  get telephone() { return this.laboratoireForm.get('telephone'); }
  get email() { return this.laboratoireForm.get('email'); }
  get mdp() { return this.laboratoireForm.get('mdp'); }

  ngOnInit(): void {
    this.id = this.rout.snapshot.params['id'];

    this.services.findLaboratoireById(this.id).subscribe({
      next: (result) => {
        this.laboratoireForm.patchValue({
          nom: result.nom,
          adresse: result.adresse,
          telephone: result.telephone,
          email: result.email,
          mdp: result.mdp
        });
      },
      error: () => {
        Swal.fire({ icon: 'error', title: 'Erreur', text: "Impossible de charger les informations du laboratoire" });
      }
    });
  }

  updateLaboratoire() {
    if (this.laboratoireForm.invalid) {
      let errorMessages: string[] = [];
      Object.keys(this.laboratoireForm.controls).forEach(key => {
        const control = this.laboratoireForm.get(key);
        if (control?.invalid) errorMessages.push(`Champ invalide : ${key}`);
      });
      Swal.fire({ icon: 'error', title: 'Champs invalides', html: errorMessages.join('<br>') });
      return;
    }

    const data = this.laboratoireForm.value;

    // ✅ this.id existant → PUT → UPDATE (pas CREATE)
    const laboratoire = new Laboratoire(
      this.id,
      data.nom,
      data.adresse,
      data.telephone,
      data.email,
      data.mdp
    );

    this.services.updateLaboratoire(this.id, laboratoire).subscribe({
      next: () => {
        Swal.fire({ icon: 'success', title: 'Succès', text: 'Laboratoire modifié avec succès !', timer: 2000, showConfirmButton: false })
          .then(() => this.router.navigate(['/listresponsablelaboratoire']));
      },
      error: () => {
        Swal.fire({ icon: 'error', title: 'Erreur', text: "Une erreur est survenue lors de la modification" });
      }
    });
  }

  goToList() {
    this.router.navigate(['/listresponsablelaboratoire']);
  }
}