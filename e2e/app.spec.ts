import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('al inicio no se muestra ninguna figura', async ({ page }) => {
  await expect(page.locator('ion-select')).toBeVisible();
  await expect(page.locator('app-circulo')).toHaveCount(0);
  await expect(page.locator('app-triangulo')).toHaveCount(0);
});

test('calcula el perímetro del círculo al presionar el botón', async ({ page }) => {
  await page.locator('ion-select').click();
  await page.getByRole('radio', { name: 'círculo' }).click();
  await page.getByRole('button', { name: 'Aceptar' }).click();

  await page.getByLabel('Radio (cm)').fill('15');
  await expect(page.getByText('El perímetro es')).toHaveCount(0);
  await page.getByRole('button', { name: 'Calcular el perímetro' }).click();
  await expect(page.getByText('El perímetro es 94.25 cm')).toBeVisible();
});

test('calcula el perímetro del triángulo y valida que sea escaleno', async ({ page }) => {
  await page.locator('ion-select').click();
  await page.getByRole('radio', { name: 'triángulo' }).click();
  await page.getByRole('button', { name: 'Aceptar' }).click();

  await page.getByLabel('Lado A (cm)').fill('10');
  await page.getByLabel('Lado B (cm)').fill('20');
  await page.getByLabel('Lado C (cm)').fill('15');
  await page.getByRole('button', { name: 'Calcular el perímetro' }).click();
  await expect(page.getByText('El perímetro es 45 cm')).toBeVisible();

  // Al cambiar un lado se borra el resultado y se avisa si hay lados iguales.
  // first(): en móvil Ionic duplica por un instante el campo enfocado.
  await page.getByLabel('Lado C (cm)').first().fill('20');
  await expect(page.getByText('El perímetro es')).toHaveCount(0);
  await expect(page.getByText('los tres lados deben ser distintos')).toBeVisible();
});
