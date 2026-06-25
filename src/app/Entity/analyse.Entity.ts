import { Laboratoire } from "./laboratoire.Entity";
import { Medecin } from "./medecin.Entity";
import { Patient } from "./patient.Entity";

export interface Analyse {
  id?: number;

  testMedecin: string;
  testLabo: string;

  medecin: Medecin;
  patient: Patient;
  laboratoire: Laboratoire;
}