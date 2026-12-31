import { TrianguloEscaleno } from './triangulo-escaleno';

/**
 * Un triángulo equilátero tiene sus tres lados iguales, por eso su
 * constructor recibe un solo lado y se lo entrega tres veces a la clase padre.
 * No define calcularPerimetro() porque hereda el de TrianguloEscaleno.
 */
export class TrianguloEquilatero extends TrianguloEscaleno {
  constructor(ladoA: number) {
    super(ladoA, ladoA, ladoA);
  }
}
