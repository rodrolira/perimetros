import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonImg,
  IonInput,
  IonText,
} from '@ionic/angular';

import { Circulo } from '../../modelos/circulo';

@Component({
  selector: 'app-circulo',
  standalone: true,
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  imports: [
    NgIf,
    ReactiveFormsModule,
    IonButton,
    IonCard,
    IonCardContent,
    IonCardHeader,
    IonCardSubtitle,
    IonCardTitle,
    IonImg,
    IonInput,
    IonText,
  ],
})
export class CirculoComponent {
  // Formulario reactivo: el radio es obligatorio y debe ser mayor que cero.
  formulario = new FormGroup({
    radio: new FormControl<number | null>(null, [Validators.required, Validators.min(0.01)]),
  });

  // Es null mientras no se presione el botón, así *ngIf oculta el mensaje.
  perimetro: number | null = null;

  // Se ejecuta con el evento click del botón.
  calcularPerimetro(): void {
    const circulo = new Circulo(Number(this.formulario.value.radio));
    // Se redondea a 2 decimales para mostrarlo en pantalla.
    this.perimetro = Number(circulo.calcularPerimetro().toFixed(2));
  }

  // Si el usuario cambia el radio, el resultado anterior ya no es válido.
  borrarResultado(): void {
    this.perimetro = null;
  }
}
