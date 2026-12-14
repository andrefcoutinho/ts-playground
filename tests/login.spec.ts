// Lab 08 · O mesmo teste de login, em TypeScript + Playwright.
//   npx playwright test login --project=chromium
import { test, expect } from '@playwright/test';

test('login com sucesso', async ({ page }) => {                     // T1
  await page.goto('/login');                                        // T2
  await page.getByLabel('Utilizador').fill('ana');                  // T3
  await page.getByLabel('Palavra-passe').fill('s3cret');            // T4
  await page.getByRole('button', { name: 'Entrar' }).click();       // T5

  await expect(page.getByRole('heading')).toHaveText('Olá, Ana');   // T6
});                                                                 // T7
