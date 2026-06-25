import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { ListAdminComponent } from './list-admin/list-admin.component';
import { AjouterAdminComponent } from './ajouter-admin/ajouter-admin.component';
import { AjouterPatientComponent } from './ajouter-patient/ajouter-patient.component';
import { AjouterMedecinComponent } from './ajouter-medecin/ajouter-medecin.component';
import { AjouterPharmacieComponent } from './ajouter-pharmacie/ajouter-pharmacie.component';
import { AjouterLaboratoireComponent } from './ajouter-laboratoire/ajouter-laboratoire.component';

import { AuthGuard } from './service/Auth.service';
import { ModifierAdminComponent } from './modifier-admin/modifier-admin.component';
import { HomeComponent } from './home/home.component';
import { ProfileComponent } from './profile/profile.component';
import { UpdateProfileComponent } from './update-profile/update-profile.component';
import { ListPatientComponent } from './list-patient/list-patient.component';
import { ListLaboratoireComponent } from './list-laboratoire/list-laboratoire.component';

import { ListMedecinComponent } from './list-medecin/list-medecin.component';
import { ListPharmacieComponent } from './list-pharmacie/list-pharmacie.component';
import { ModifierMedecinComponent } from './modifier-medecin/modifier-medecin.component';
import { ModifierLaboratoireComponent } from './modifier-laboratoire/modifier-laboratoire.component';
import { ModifierPatientComponent } from './modifier-patient/modifier-patient.component';
import { ModifierPharmacieComponent } from './modifier-pharmacie/modifier-pharmacie.component';

import { ListContactComponent } from './list-contact/list-contact.component';
import { ListeAnalyseComponent } from './liste-analyse/liste-analyse.component';
import { ListeOrdonnanceComponent } from './liste-ordonnance/liste-ordonnance.component';
import { MedecinRendezvousComponent } from './medecin-rendezvous/medecin-rendezvous.component';
import { AjouterLivreurComponent } from './ajouter-livreur/ajouter-livreur.component';
import { ListLivreurComponent } from './list-livreur/list-livreur.component';
import { ModifierLivreurComponent } from './modifier-livreur/modifier-livreur.component';
const routes: Routes = [
  {path:'',component:LoginComponent},
  {path:'ajouteradmin',component:AjouterAdminComponent, canActivate: [AuthGuard]},
  {path:'listadmin',component:ListAdminComponent, canActivate: [AuthGuard]},
  { path: 'ajouterpatient', component: AjouterPatientComponent, canActivate: [AuthGuard]},
  {path: 'ajoutermedecin', component: AjouterMedecinComponent, canActivate: [AuthGuard]},
  { path: 'ajouterresponsablepharmacie', component: AjouterPharmacieComponent, canActivate: [AuthGuard]},
  {path: 'ajouterresponsablelaboratoire', component: AjouterLaboratoireComponent, canActivate: [AuthGuard]},
 
  {path: 'modifieradmin/:id', component: ModifierAdminComponent, canActivate: [AuthGuard]},
  {path: 'home', component: HomeComponent, canActivate: [AuthGuard]},
  {path:'profile/:id',component:ProfileComponent, canActivate: [AuthGuard]},
  {path:'updateprofile/:id',component:UpdateProfileComponent, canActivate: [AuthGuard]},
  {path: 'listpatient', component: ListPatientComponent, canActivate: [AuthGuard]},
  {path: 'listresponsablelaboratoire', component: ListLaboratoireComponent, canActivate: [AuthGuard]},
  
  { path: 'list-medecin', component: ListMedecinComponent, canActivate: [AuthGuard]},
  {path: 'listresponsablepharmacie', component: ListPharmacieComponent, canActivate: [AuthGuard]},
{path:'modifierresponsablemedecin/:id', component: ModifierMedecinComponent, canActivate: [AuthGuard]},
{path:'modifierresponsablelaboratoire/:id', component: ModifierLaboratoireComponent, canActivate: [AuthGuard]},
{path:'modifierresponsablepatient/:id', component: ModifierPatientComponent, canActivate: [AuthGuard]},
{path:'modifierresponsablepharmacie/:id', component: ModifierPharmacieComponent, canActivate: [AuthGuard]},
{path:'listcontact',component:ListContactComponent,canActivate:[AuthGuard]},

{path:'listanalyse', component: ListeAnalyseComponent, canActivate: [AuthGuard]},
{path:'listordonnance', component: ListeOrdonnanceComponent, canActivate: [AuthGuard]},
{path:'medecinrendezvous', component: MedecinRendezvousComponent, canActivate: [AuthGuard]},
{path:'ajouterlivreur', component: AjouterLivreurComponent, canActivate: [AuthGuard]},
{ path: 'listlivreurs', component: ListLivreurComponent },
{path:'modifierlivreur/:id', component: ModifierLivreurComponent, canActivate: [AuthGuard]}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
