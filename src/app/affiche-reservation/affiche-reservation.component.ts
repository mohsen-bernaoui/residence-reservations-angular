import { Component, OnInit } from '@angular/core';
import { Reservation } from '../model/reservation';
import { ReservationService } from '../service/reservation.service';

@Component({
  selector: 'app-affiche-reservation',
  templateUrl: './affiche-reservation.component.html',
  styleUrls: ['./affiche-reservation.component.css']
})
export class AfficheReservationComponent implements OnInit {
  reservations: Reservation[] = [];
  error = '';

  constructor(private service: ReservationService) {}

  ngOnInit(): void {
    this.service.getAll().subscribe({
      next: (reservations) => (this.reservations = reservations),
      error: () => (this.error = 'Les réservations sont indisponibles.')
    });
  }

  remove(id: number): void {
    this.service.delete(id).subscribe({
      next: () => (this.reservations = this.reservations.filter((r) => r.idReservation !== id)),
      error: () => (this.error = "La réservation n'a pas pu être supprimée.")
    });
  }
}
