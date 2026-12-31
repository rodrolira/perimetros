import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import type { AbstractControl, ValidationErrors } from '@angular/forms';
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

import { TrianguloEscaleno } from '../../modelos/triangulo-escaleno';

/**
 * Validador del formulario completo: compara los tres lados entre sí.
 * Devuelve null si forman un triángulo escaleno, o el error encontrado.
 */
function validarEscaleno(formulario: AbstractControl): ValidationErrors | null {
  const { ladoA, ladoB, ladoC } = formulario.value;

  // Si falta algún lado, de eso ya se encarga Validators.required.
  if (!ladoA || !ladoB || !ladoC) {
    return null;
  }

  // Escaleno: los tres lados deben ser distintos.
  if (ladoA === ladoB || ladoB === ladoC || ladoA === ladoC) {
    return { ladosIguales: true };
  }

  // Cada lado debe ser menor que la suma de los otros dos.
  if (ladoA >= ladoB + ladoC || ladoB >= ladoA + ladoC || ladoC >= ladoA + ladoB) {
    return { noFormaTriangulo: true };
  }

  return null;
}

@Component({
  selector: 'app-triangulo',
  standalone: true,
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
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
export class TrianguloComponent {
  // Formulario reactivo: un control por cada lado, más el validador del grupo.
  formulario = new FormGroup(
    {
      ladoA: new FormControl<number | null>(null, [Validators.required, Validators.min(0.01)]),
      ladoB: new FormControl<number | null>(null, [Validators.required, Validators.min(0.01)]),
      ladoC: new FormControl<number | null>(null, [Validators.required, Validators.min(0.01)]),
    },
    { validators: validarEscaleno },
  );

  // Es null mientras no se presione el botón, así *ngIf oculta el mensaje.
  perimetro: number | null = null;

  // Se ejecuta con el evento click del botón.
  calcularPerimetro(): void {
    const { ladoA, ladoB, ladoC } = this.formulario.value;
    const triangulo = new TrianguloEscaleno(Number(ladoA), Number(ladoB), Number(ladoC));
    // Se redondea a 2 decimales para mostrarlo en pantalla.
    this.perimetro = Number(triangulo.calcularPerimetro().toFixed(2));
  }

  // Si el usuario cambia un lado, el resultado anterior ya no es válido.
  borrarResultado(): void {
    this.perimetro = null;
  }
}
