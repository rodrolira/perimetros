import { FiguraGeometrica } from './figura-geometrica';

export class Circulo extends FiguraGeometrica {
  private radio: number;

  constructor(radio: number) {
    // super() llama al constructor de FiguraGeometrica.
    super('Círculo');
    this.radio = radio;
  }

  // Perímetro del círculo: P = 2 · π · r
  public override calcularPerimetro(): number {
    return 2 * Math.PI * this.radio;
  }
}
