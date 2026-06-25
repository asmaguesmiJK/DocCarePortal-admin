// livreur.Entity.ts
export class Livreur {
  constructor(
    public id: number | undefined,
    public nom: string,
    public prenom: string,
    public email: string,
    public password: string,
    public telephone: string,
    public adresse: string,
    public statut?: string,
    public etat?: boolean
  ) {}
}