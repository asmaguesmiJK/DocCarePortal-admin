import { Component } from '@angular/core';
import { FormGroup, FormBuilder, FormControl, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import Swal from 'sweetalert2';
import { Patient } from '../Entity/patient.Entity';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-modifier-patient',
  templateUrl: './modifier-patient.component.html',
  styleUrls: ['./modifier-patient.component.css']
})
export class ModifierPatientComponent {

  id: number;
  patientForm: FormGroup;

  constructor(
    private services: CrudService,
    private router: Router,
    private fb: FormBuilder,
    private rout: ActivatedRoute
  ) {

    let formControls = {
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
        Validators.minLength(3)
      ]),
      age: new FormControl('', [
        Validators.required,
        Validators.min(0),
        Validators.max(120)
      ]),
      telephone: new FormControl('', [
        Validators.required,
        Validators.pattern("^[0-9]{8}$")
      ]),
     
    };

    this.patientForm = this.fb.group(formControls);
  }

  // ========================
  // GETTERS
  // ========================
  get nom() { return this.patientForm.get('nom'); }
  get prenom() { return this.patientForm.get('prenom'); }
  get email() { return this.patientForm.get('email'); }
  get mdp() { return this.patientForm.get('mdp'); }
  get age() { return this.patientForm.get('age'); }
  get telephone() { return this.patientForm.get('telephone'); }
  

  // ========================
  // LOAD DATA
  // ========================
  ngOnInit(): void {
    let idEvent = this.rout.snapshot.params['id'];
    this.id = idEvent;

    this.services.findPatientById(idEvent).subscribe({
      next: (result) => {

        this.patientForm.patchValue({
          nom: result.nom,
          prenom: result.prenom,
          email: result.email,
          mdp: result.mdp,
          age: result.age,
          telephone: result.telephone,
          
        });

      },
      error: () => {
        Swal.fire({
          icon: 'error',
          title: 'Erreur',
          text: 'Impossible de charger les informations du patient'
        });
      }
    });
  }

  // ========================
  // UPDATE
  // ========================
  updatePatient() {

    if (this.patientForm.invalid) {

      let errorMessages: string[] = [];

      Object.keys(this.patientForm.controls).forEach(key => {
        const control = this.patientForm.get(key);
        if (control?.invalid) {
          errorMessages.push("Champ invalide : " + key);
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

    let data = this.patientForm.value;

    let patient = new Patient(
      this.id,
      data.nom,
      data.prenom,
      data.email,
      data.mdp,
      data.age,
      data.telephone,
      
    );

    this.services.updatePatient(this.id, patient).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Succès',
          text: 'Patient modifié avec succès !',
          timer: 2000,
          showConfirmButton: false
        }).then(() => {
          this.router.navigate(['/listpatient']).then(() => {
            window.location.reload();
          });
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

  // ========================
  // CANCEL BUTTON
  // ========================
  goToList() {
    this.router.navigate(['/listpatient']);
  }
}