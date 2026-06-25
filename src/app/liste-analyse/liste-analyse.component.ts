import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Analyse } from '../Entity/analyse.Entity';
import { CrudService } from '../service/crud.service';

@Component({
  selector: 'app-liste-analyse',
  templateUrl: './liste-analyse.component.html',
  styleUrls: ['./liste-analyse.component.css']
})
export class ListeAnalyseComponent {

listeAnalyse: Analyse[] = [];

  constructor(private service: CrudService, private router: Router) {}

  ngOnInit(): void {
    this.getAllAnalyses();
  }

  getAllAnalyses() {
    this.service.getAnalyses()
      .subscribe(data => {
        this.listeAnalyse = data;
        console.log(this.listeAnalyse);
      });
  }

  deleteAnalyse(analyse: Analyse) {
    if (confirm("Voulez-vous supprimer cette analyse ?")) {
      this.service.deleteAnalyse(analyse.id!)
        .subscribe(() => {
          this.getAllAnalyses();
        });
    }
  }
}