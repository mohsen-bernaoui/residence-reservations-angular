import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Reservation } from '../model/reservation';
@Injectable({
  providedIn: 'root'
})
export class ReservationService {
  private apiUrl = 'http://localhost:8080/mon-application';
  constructor(private _http: HttpClient) { 

  addReservationtoDB(reser: Reservation): Observable<Reservation> {
    return this._http.post<Reservation>(`${this.apiUrl}/addReservation`, reser);
  }

  // READ
  getAllReservations(): Observable<Reservation[]> {
    return this.http.get<Reservation[]>(`${this.apiUrl}/getAllReservations`);
  }

  getReservationById(id: number): Observable<Reservation> {
    return this.http.get<Reservation>(`${this.apiUrl}/getReservationById/${id}`);
  }

  // UPDATE
  updateReservation(id: number, updatedReservation: Reservation): Observable<Reservation> {
    return this.http.put<Reservation>(`${this.apiUrl}/updateReservation/${id}`, updatedReservation);
  }

  // DELETE
  deleteReservation(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/deleteReservation/${id}`);
  }
}
  }

