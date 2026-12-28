import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { ReservationService } from '../service/reservation.service';

@Component({
  selector: 'app-ajout-reservation',
  templateUrl: './ajout-reservation.component.html',
  styleUrls: ['./ajout-reservation.component.css']
})
export class AjoutReservationComponent {
  saving = false;
  error = '';

  constructor(private service: ReservationService, private router: Router) {}

  add(form: NgForm): void {
    const { anneeUniversitaire, estValide } = form.value;
    this.saving = true;
    this.error = '';
    this.service.add({ idReservation: 0, anneeUniversitaire, estValide: !!estValide }).subscribe({
      next: () => this.router.navigate(['/reservation/afficherReservation']),
      error: () => {
        this.error = "La réservation n'a pas pu être enregistrée.";
        this.saving = false;
      }
    });
  }
}
