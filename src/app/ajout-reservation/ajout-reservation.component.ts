import { Component } from '@angular/core';
import { Reservation } from '../model/reservation';

@Component({
  selector: 'app-ajout-reservation',
  templateUrl: './ajout-reservation.component.html',
  styleUrls: ['./ajout-reservation.component.css']
})
export class AjoutReservationComponent implements OnInit {
  reservations: Reservation[] = [];
  newReservation: Reservation = new Reservation(0, new Date(), false);
  selectedReservation: Reservation | null = null;
  constructor(private yourService: YourService) {}

  ngOnInit(): void {

  }


  addReservation(): void {
    this.yourService.addReservationtoDB(this.newReservation).subscribe(
      (data) => {
        this.reservations.push(data);
        this.newReservation = new Reservation(0, new Date(), false); // Clear the form
      },
      (error) => {
        console.error('Error adding reservation:', error);
      }
    );
  }
}
