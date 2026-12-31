/**
 * Clase base de la jerarquía. Es abstracta: no se puede instanciar,
 * solo sirve para que otras figuras hereden de ella.
 */
export abstract class FiguraGeometrica {
  private nombre: string;

  constructor(nombre: string) {
    this.nombre = nombre;
  }

  // Método abstracto: cada clase hija está obligada a implementarlo.
  public abstract calcularPerimetro(): number;
}
