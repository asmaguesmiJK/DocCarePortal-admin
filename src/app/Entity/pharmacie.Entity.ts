export class Pharmacie {
    constructor(
        public id?: number,
        public nom?: string,
        public adresse?: string,
        public telephone?: string,
        public email?: string,
        public mdp?: string,
         public etat?: boolean,
                // ✅ position 7
        public emailVerified?: boolean,
    ) {}
}
