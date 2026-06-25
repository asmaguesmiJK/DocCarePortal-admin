import { Medecin } from "./medecin.Entity";
import { Patient } from "./patient.Entity";
import { Pharmacie } from "./pharmacie.Entity";

export interface Ordonnance {
  id?: number;

  fiche: string;
  dateEmission: string; // LocalDate تتحول string في Angular

  medecin: Medecin;
  patient: Patient;
  pharmacie: Pharmacie;

  statu: string;
}