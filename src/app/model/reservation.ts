export class Reservation {
  idReservation: number;
  anneeUniversitaire: Date;
  estValide: boolean;

  constructor(idReservation: number, anneeUniversitaire: Date, estValide: boolean) {
    this.idReservation = idReservation;
    this.anneeUniversitaire = anneeUniversitaire;
    this.estValide = estValide;
  }
}
