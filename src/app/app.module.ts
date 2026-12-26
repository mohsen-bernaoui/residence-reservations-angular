import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { HttpClientModule } from '@angular/common/http'
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NavbarComponent } from './navbar/navbar.component';
import { ReservationComponent } from './reservation/reservation.component';
import { AjoutReservationComponent } from './ajout-reservation/ajout-reservation.component';
import { AfficheReservationComponent } from './affiche-reservation/affiche-reservation.component';
@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    ReservationComponent,
    AjoutReservationComponent,
    AfficheReservationComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    HttpClientModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
