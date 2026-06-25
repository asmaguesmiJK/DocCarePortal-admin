import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { AjouterAdminComponent } from './ajouter-admin/ajouter-admin.component';
import { ListAdminComponent } from './list-admin/list-admin.component';
import { LoginComponent } from './login/login.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { AjouterPatientComponent } from './ajouter-patient/ajouter-patient.component';
import { AjouterMedecinComponent } from './ajouter-medecin/ajouter-medecin.component';
import { AjouterPharmacieComponent } from './ajouter-pharmacie/ajouter-pharmacie.component';
import { AjouterLaboratoireComponent } from './ajouter-laboratoire/ajouter-laboratoire.component';

import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { MenuComponent } from './menu/menu.component';
import { ListPatientComponent } from './list-patient/list-patient.component';

import { ListLaboratoireComponent } from './list-laboratoire/list-laboratoire.component';
import { ModifierAdminComponent } from './modifier-admin/modifier-admin.component';
import { HomeComponent } from './home/home.component';
import { ProfileComponent } from './profile/profile.component';
import { UpdateProfileComponent } from './update-profile/update-profile.component';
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



@NgModule({
  declarations: [
    AppComponent,
    AjouterAdminComponent,
    ListAdminComponent,
    LoginComponent,
    AjouterPatientComponent,
    AjouterMedecinComponent,
    AjouterPharmacieComponent,
    AjouterLaboratoireComponent,
  
    HeaderComponent,
    FooterComponent,
    MenuComponent,
    ListPatientComponent,
  
    ListLaboratoireComponent,
    ModifierAdminComponent,
    HomeComponent,
    ProfileComponent,
    UpdateProfileComponent,
    ListMedecinComponent,
    ListPharmacieComponent,
    ModifierMedecinComponent,
    ModifierLaboratoireComponent,
    ModifierPatientComponent,
    ModifierPharmacieComponent,
    
    ListContactComponent,
    ListeAnalyseComponent,
    ListeOrdonnanceComponent,
    MedecinRendezvousComponent,
    AjouterLivreurComponent,
    ListLivreurComponent,
    ModifierLivreurComponent,
    
  
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
