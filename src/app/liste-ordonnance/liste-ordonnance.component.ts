import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Ordonnance } from '../Entity/ordonnance.Entity';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-liste-ordonnance',
  templateUrl: './liste-ordonnance.component.html',
  styleUrls: ['./liste-ordonnance.component.css']
})
export class ListeOrdonnanceComponent {
 listeOrdonnance: Ordonnance[] = [];

  constructor(private service: CrudService, private router: Router) {}

  ngOnInit(): void {
    this.getAllOrdonnances();
  }

  getAllOrdonnances() {
    this.service.getOrdonnances()
      .subscribe(data => {
        this.listeOrdonnance = data;
        console.log(this.listeOrdonnance);
      });
  }

  deleteOrdonnance(ord: Ordonnance) {
    if (confirm("Voulez-vous supprimer cette ordonnance ?")) {
      this.service.deleteOrdonnance(ord.id!)
        .subscribe(() => {
          this.getAllOrdonnances();
        });
    }
  }
}

