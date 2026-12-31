import { Circulo } from './circulo';
import { FiguraGeometrica } from './figura-geometrica';
import { TrianguloEquilatero } from './triangulo-equilatero';
import { TrianguloEscaleno } from './triangulo-escaleno';

describe('Jerarquía de figuras geométricas', () => {
  it('calcula el perímetro del círculo', () => {
    expect(new Circulo(15).calcularPerimetro()).toBeCloseTo(94.25, 2);
  });

  it('calcula el perímetro del triángulo escaleno', () => {
    expect(new TrianguloEscaleno(10, 20, 15).calcularPerimetro()).toBe(45);
  });

  it('el equilátero hereda el cálculo del escaleno', () => {
    const equilatero = new TrianguloEquilatero(5);
    expect(equilatero.calcularPerimetro()).toBe(15);
    expect(equilatero).toBeInstanceOf(TrianguloEscaleno);
    expect(equilatero).toBeInstanceOf(FiguraGeometrica);
  });
});
