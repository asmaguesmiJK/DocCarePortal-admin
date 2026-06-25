import { Component } from '@angular/core';
import { Rendezvous } from '../Entity/rendezvous.Entity';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-medecin-rendezvous',
  templateUrl: './medecin-rendezvous.component.html',
  styleUrls: ['./medecin-rendezvous.component.css']
})
export class MedecinRendezvousComponent {

listeRendezvous: Rendezvous[] = [];

  constructor(private service: CrudService) {}

  ngOnInit(): void {
    this.getAllRendezVous();
  }

  // ✅ GET ALL
  getAllRendezVous() {
    this.service.getAllRendezVous()
      .subscribe(data => {
        this.listeRendezvous = data;
      });
  }

  // ❌ DELETE
  deleteRendezvous(rdv: Rendezvous) {
    if (confirm("Voulez-vous supprimer ce rendez-vous ?")) {
      this.service.deleteRendezVous(rdv.id!)
        .subscribe(() => {
          this.getAllRendezVous();
        });
    }
  }

  // ✅ label statut
  getStatutLabel(statut: string): string {
    const map: any = {
      DEM: 'Demande',
      CON: 'Confirmé',
      ATT: 'En attente',
      LIB: 'Libre',
      PLA: 'Planifié',
      CUR: 'En cours',
      RES: 'Réservé',
      TER: 'Terminé',
      ANN: 'Annulé',
      BLOQUER: 'Bloqué',
      DISPONIBLE: 'Disponible'
    };
    return map[statut] || statut;
  }
}