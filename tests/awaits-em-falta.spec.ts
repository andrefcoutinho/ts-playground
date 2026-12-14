// Lab 11 · Este teste passa. E não devia: tem TRÊS erros de async.
//   npx playwright test awaits --project=chromium
import { test, expect } from '@playwright/test';

test('o admin entra e vê o menu completo', async ({ page }) => {
  await page.goto('/login');
  await page.getByLabel('Utilizador').fill('ana');
  await page.getByLabel('Palavra-passe').fill('s3cret');
  await page.getByRole('button', { name: 'Entrar' }).click();

  await expect(page.getByText('Olá, Ana')).toBeVisible();

  const entradas = ['Início', 'Encomendas', 'Nova encomenda', 'Produtos', 'Utilizadores', 'Perfil'];
  for (const nome of entradas) {
    await expect(page.getByRole('menuitem', { name: nome, exact: true })).toBeVisible();
  }

  await expect(page).toHaveURL('/admin');
});
