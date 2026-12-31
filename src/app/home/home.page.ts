import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonContent, IonHeader, IonItem, IonSelect, IonSelectOption, IonTitle, IonToolbar } from '@ionic/angular';

import { CirculoComponent } from '../componentes/circulo/circulo.component';
import { TrianguloComponent } from '../componentes/triangulo/triangulo.component';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [
    NgIf,
    FormsModule,
    IonContent,
    IonHeader,
    IonItem,
    IonSelect,
    IonSelectOption,
    IonTitle,
    IonToolbar,
    CirculoComponent,
    TrianguloComponent,
  ],
})
export class HomePage {
  // Guarda la opción elegida en el ion-select. Parte vacía: no se muestra nada.
  figuraSeleccionada = '';
}
