
export abstract class FiguraGeometrica {
  private nombre: string;

  constructor(nombre: string) {
    this.nombre = nombre;
  }

  // Método abstracto: cada clase hija está obligada a implementarlo.
  public abstract calcularPerimetro(): number;
}
