import { Component } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { Chart, registerables } from 'chart.js';
import { forkJoin } from 'rxjs';
import { CrudService } from '../service/crud.service';
import { Medecin } from '../Entity/medecin.Entity';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
totalAdmin: number = 0;
  totalPatien: number = 0;
  totalLaboratoire: number = 0;
  totalPharmacie: number = 0;
  totalMedecin: number = 0;
  totalLivreur: number = 0;

  myGroup: FormGroup;

  private percentageChart?: Chart;
  private timer: any;

  constructor(private router: Router, private service: CrudService) {
    this.myGroup = new FormGroup({
      firstName: new FormControl()
    });

    Chart.register(...registerables);
  }

  ngOnInit(): void {
   
    this.loadStats();

  
    this.timer = setInterval(() => {
      this.loadStats();
    }, 5000);
  }

  ngOnDestroy(): void {
    if (this.timer) clearInterval(this.timer);

    
    if (this.percentageChart) {
      this.percentageChart.destroy();
      this.percentageChart = undefined;
    }
  }

  loadStats() {
    forkJoin({
      admins: this.service.getAdmin(),
      Patiens: this.service. getPatient(),
      Laboratoire: this.service.getLaboratoire(),
      Pharmacie: this.service.getPharmacie(),
      Medecin: this.service.getMedecin(),
      Livreur: this.service. getLivreurs()
    }).subscribe({
      next: ({ admins, Patiens, Laboratoire, Pharmacie, Medecin, Livreur }) => {
        this.totalAdmin = admins?.length || 0;
        this.totalPatien = Patiens?.length || 0;
        this.totalLaboratoire = Laboratoire?.length || 0;
        this.totalPharmacie = Pharmacie?.length || 0;
        this.totalMedecin = Medecin?.length || 0;
        this.totalLivreur = Livreur?.length || 0;

        this.renderOrUpdatePercentageChart();
      },
      error: (err) => {
        console.error('Erreur loadStats:', err);
      }
    });
  }

  renderOrUpdatePercentageChart() {
    const total =
      this.totalAdmin +
      this.totalPatien +
      this.totalLaboratoire +
      this.totalPharmacie +
      this.totalMedecin +
      this.totalLivreur;

    const percentageAdmin = total ? (this.totalAdmin / total) * 100 : 0;
    const percentagePatien = total ? (this.totalPatien / total) * 100 : 0;
    const percentageLaboratoire = total ? (this.totalLaboratoire / total) * 100 : 0;
    const percentagePharmacie = total ? (this.totalPharmacie / total) * 100 : 0;
    const percentageMedecin = total ? (this.totalMedecin / total) * 100 : 0;
    const percentageLivreur = total ? (this.totalLivreur / total) * 100 : 0;

    
    if (this.percentageChart) {
      this.percentageChart.data.labels = [
        'Admin',
        'Patien',
        'Laboratoire',
        'Pharmacie',
        'Medecin',
        'Livreur',
      ];

      this.percentageChart.data.datasets[0].data = [
        percentageAdmin,
        percentagePatien,
        percentageLaboratoire,
        percentagePharmacie,
        percentageMedecin,
        percentageLivreur,
      ];

      this.percentageChart.update();
      return;
    }

   
    this.percentageChart = new Chart('percentageCanvas', {
      type: 'pie',
      data: {
        labels: ['Admin', 'Patien', 'Laboratoire', 'Pharmacie','Medecin','Livreur'],
        datasets: [{
          label: 'Pourcentage global',
          data: [
            percentageAdmin,
            percentagePatien,
            percentageLaboratoire,
            percentagePharmacie,
            percentageMedecin,
            percentageLivreur
          ],
          backgroundColor: [
            '#0d6efd',
            '#871960', 
            '#c6691d', 
            '#8b5ce3',  
            '#e91e63'
          ],
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom'
          },
          title: {
            display: true,
            text: 'Pourcentage Admin / Patien / Laboratoire / Pharmacie/Medecin/Livreur',
          },
          tooltip: {
            callbacks: {
label: (ctx) => `${ctx.label}: ${Number(ctx.raw)?.toFixed(1)} %`
            }
          }
        }
      }
    });
  }
}
