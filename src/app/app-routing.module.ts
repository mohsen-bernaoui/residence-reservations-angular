import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AjoutReservationComponent } from './ajout-reservation/ajout-reservation.component';
import { AfficheReservationComponent } from './affiche-reservation/affiche-reservation.component';

const list = '/reservation/afficherReservation';

const routes: Routes = [
  { path: 'reservation/ajouterReservation', component: AjoutReservationComponent },
  { path: 'reservation/afficherReservation', component: AfficheReservationComponent },
  { path: '', pathMatch: 'full', redirectTo: list },
  { path: '**', redirectTo: list }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
