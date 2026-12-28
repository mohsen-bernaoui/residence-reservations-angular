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
  loading = false;
  error = '';

  constructor(private service: ReservationService) {}

  get validCount(): number {
    return this.reservations.filter((r) => r.estValide).length;
  }

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading = true;
    this.error = '';
    this.service.getAll().subscribe({
      next: (reservations) => {
        this.reservations = reservations;
        this.loading = false;
      },
      error: () => {
        this.error = 'Les réservations sont indisponibles.';
        this.loading = false;
      }
    });
  }

  remove(id: number): void {
    if (!confirm(`Supprimer la réservation ${id} ?`)) {
      return;
    }
    this.error = '';
    this.service.delete(id).subscribe({
      next: () => (this.reservations = this.reservations.filter((r) => r.idReservation !== id)),
      error: () => (this.error = "La réservation n'a pas pu être supprimée.")
    });
  }
}
