import { Component, NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NavbarComponent } from './navbar/navbar.component';
import { ReservationComponent } from './reservation/reservation.component';
import { AjoutReservationComponent } from './ajout-reservation/ajout-reservation.component';
import { AfficheReservationComponent } from './affiche-reservation/affiche-reservation.component';

const routes: Routes = [
  {
    path:"reservation",component:ReservationComponent
  },{
    path:"reservation",children:[
      {
        path:"ajouterReservation", component:AjoutReservationComponent
      },
      {
        path:"afficherReservation",component:AfficheReservationComponent
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {
  
 }
