import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Admin } from '../Entity/Admin.Entity';
import { Patient } from '../Entity/patient.Entity';
import { Medecin } from '../Entity/medecin.Entity';
import { Pharmacie } from '../Entity/pharmacie.Entity';
import { Laboratoire } from '../Entity/laboratoire.Entity';

import { Contact } from '../Entity/contact.Entity';
import { Observable } from 'rxjs';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Analyse } from '../Entity/analyse.Entity';
import { Ordonnance } from '../Entity/ordonnance.Entity';
import { Livreur } from '../Entity/Livreur.entity';

@Injectable({
  providedIn: 'root'
})
export class CrudService {

helper=new JwtHelperService();

  apiUrl = 'http://localhost:8081/api';


  constructor(private http: HttpClient) { }
 getLaboratoire() {
  return this.http.get<Laboratoire[]>(this.apiUrl + '/laboratoire');
}

onDeleteLaboratoire(id: number) {
  return this.http.delete(this.apiUrl + '/laboratoire/' + id);
}





  onDeletePatient(id: number) {
    const url = `${this.apiUrl}/patient/${id}`;
    return this.http.delete(url);
  }
 getPatient(){
  return this.http.get<Patient[]>(this.apiUrl + "/patient");
}
onDeleteMedecin(id: number) {
  const url = `${this.apiUrl}/medecin/${id}`;
  return this.http.delete(url);
}

getMedecin() {
  return this.http.get<Medecin[]>(this.apiUrl + "/medecin");
}
onDeletePharmacie(id: number) {
  const url = `${this.apiUrl}/pharmacie/${id}`;
  return this.http.delete(url);
}

getPharmacie() {
  return this.http.get<Pharmacie[]>(this.apiUrl + "/pharmacie");
}
addadmin(admin:Admin){
    return this.http.post<any>(this.apiUrl+"/admin", admin);
  }
   addPatient(patient: Patient) {
    return this.http.post<any>(this.apiUrl + "/patient", patient);
  }
  addMedecin(medecin: Medecin) {
    return this.http.post<any>(this.apiUrl + "/medecin", medecin);
  }
   addPharmacie(pharmacie: Pharmacie) {
    return this.http.post<any>(this.apiUrl + "/pharmacie", pharmacie);
  }
  addLaboratoire(laboratoire: Laboratoire) {
    return this.http.post<any>(this.apiUrl + "/laboratoire", laboratoire);
  }
  
  getAdmin(): Observable<Admin[]>{
    return this.http.get<Admin[]>(this.apiUrl +"/admin");
  }
  onDeleteAdmin(id : number){
    const url =`${this.apiUrl+"/admin"}/${id}` //lire id dans entity admin 
    return this.http.delete(url )
  }
  loginAdmin(admin:Admin){
    return this.http.post<any>(this.apiUrl+"/admin/login", admin);
  }
  
  userDetails(){
    let token:any=localStorage.getItem('myToken'); 
    let decodeToken= this.helper.decodeToken(token); 
     return decodeToken.data; 
   }
   isLoggedIn(){

    let token = localStorage.getItem("myToken");

    if (token) {
      return true ;
    } else {
      return false;
    }
  }
  updateAdmin(id:number,admin: Admin) {
    const url = `${this.apiUrl}/admin/${id}`;
    return this.http.put<any>(url,admin);
  }
 // ✅ Doit ressembler à ça — PUT avec l'ID dans l'URL
updateLaboratoire(id: number, laboratoire: Laboratoire): Observable<Laboratoire> {
  return this.http.put<Laboratoire>(`${this.apiUrl}/laboratoire/${id}`, laboratoire);
}
  findLaboratoireById(id : number): Observable<Laboratoire> {
    const url = `${this.apiUrl}/laboratoire/${id}`;
    return this.http.get<Laboratoire>(url);
  }
   findAdminById(id : number): Observable<Admin> {
    const url = `${this.apiUrl}/admin/${id}`;
    return this.http.get<Admin>(url)
  }
    findMedecinById(id : number): Observable<Medecin> {
    const url = `${this.apiUrl}/medecin/${id}`;
    return this.http.get<Medecin>(url);
  }
   updateMedecin(id:number,medecin: Medecin) {
    const url = `${this.apiUrl}/medecin/${id}`;
    return this.http.put<any>(url,medecin);
   }
    findPatientById(id : number): Observable<Patient> {
      const url = `${this.apiUrl}/patient/${id}`;
      return this.http.get<Patient>(url);
  }
   updatePatient(id:number,patient: Patient) {
    const url = `${this.apiUrl}/patient/${id}`;
    return this.http.put<any>(url,patient);
   }
    findPharmacieById(id : number): Observable<Pharmacie> {
      const url = `${this.apiUrl}/pharmacie/${id}`;
      return this.http.get<Pharmacie>(url);
  }
    updatePharmacie(id:number,pharmacie: Pharmacie) {
    const url = `${this.apiUrl}/pharmacie/${id}`;
    return this.http.put<any>(url,pharmacie);
  }
  
   updateEtatMedecin(id:number,medecin: Medecin) {
    const url = `${this.apiUrl}/medecin/updateetat/${id}`;
    return this.http.put<any>(url,medecin);
   }
   getContacts(): Observable<Contact[]> {
    return this.http.get<Contact[]>(this.apiUrl + '/contact');
  }

  onDeleteContact(id: number) {
  return this.http.delete(`${this.apiUrl}/contact/${id}`);
}
// GET all analyses
getAnalyses() {
  return this.http.get<Analyse[]>(this.apiUrl + '/analyses');
}

// DELETE analyse
deleteAnalyse(id: number) {
  return this.http.delete(this.apiUrl + '/analyses/' + id);
}
// GET all ordonnances
getOrdonnances() {
  return this.http.get<Ordonnance[]>(this.apiUrl + '/ordonnances');
}

// DELETE ordonnance
deleteOrdonnance(id: number) {
  return this.http.delete(this.apiUrl + '/ordonnances/' + id);
}
getAllRendezVous() {
  return this.http.get<any[]>(this.apiUrl + '/rendezvous');
}

deleteRendezVous(id: number) {
  return this.http.delete(this.apiUrl + '/rendezvous/' + id);
}
addMedecinAdmin(medecin: any): Observable<any> {
  return this.http.post(`${this.apiUrl}/medecin/admin/ajouter`, medecin);
}
addPharmacieAdmin(pharmacie: any): Observable<any> {
  return this.http.post(`${this.apiUrl}/pharmacie/admin/ajouter`, pharmacie);
}

addLaboratoireAdmin(laboratoire: any): Observable<any> {
  return this.http.post(`${this.apiUrl}/laboratoire/admin/ajouter`, laboratoire);
}


// Vérifier que apiUrl est correct
addPatientAdmin(patient: any): Observable<any> {
  return this.http.post(`${this.apiUrl}/patient/admin/ajouter`, patient);
}
 updateEtatLaboratoire(id:number,laboratoire: Laboratoire) {
    const url = `${this.apiUrl}/laboratoire/updateetat/${id}`;
    return this.http.put<any>(url,laboratoire);
   }
   updatePharmacieEtat(id:number,pharmacie: Pharmacie) {
    const url = `${this.apiUrl}/pharmacie/updateetat/${id}`;
    return this.http.put<any>(url,pharmacie);
   }
  

  addLivreur(livreur: Livreur): Observable<any> {
  return this.http.post<any>(`${this.apiUrl}/livreur/register`, livreur);
}

  getLivreurById(id: number): Observable<Livreur> {
    return this.http.get<Livreur>(`${this.apiUrl}/livreur/${id}`);
  }

  

 
  getLivreurs(): Observable<Livreur[]> {
  return this.http.get<Livreur[]>(`${this.apiUrl}/livreur/all`);
}

deleteLivreur(id: number): Observable<void> {
  return this.http.delete<void>(`${this.apiUrl}/livreur/${id}`);
}

updateEtatLivreur(id: number, livreur: Livreur): Observable<any> {
  return this.http.put<any>(`${this.apiUrl}/livreur/updateetat/${id}`, livreur);
}


updateLivreur(id: number, livreur: Livreur): Observable<Livreur> {
  return this.http.put<Livreur>(`${this.apiUrl}/livreur/modifier`, livreur);
}
  }
