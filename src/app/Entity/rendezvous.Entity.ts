export interface Rendezvous {

   id?: number;
  date?: Date; // ou string
  dateHeure: Date;
  statutRendezVous?: string;
  medecinId: number;   // ✅ attendu par backend
  patientId: number;   
   
}