import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { expect } from '@playwright/test';

export const uc6Tc2Steps = async (page, reporter) => {
  await page.goto(process.env.E2E_BASE_URL);
  if (reporter) reporter.addStep('Accedi al sito senza effettuare il login', true);
  await expect(page).toHaveURL(/login/i, { timeout: 10000 });
  if (reporter) reporter.addStep('La pagina di login viene visualizzata', true);

  const navbar = new NavbarPage(page);
  if (reporter) reporter.addStep('Tenta di accedere alla funzione di logout', true);
  await expect(navbar.userIcon).toBeHidden({ timeout: 10000 });
  if (reporter) reporter.addStep('Il sistema richiede l’autenticazione', true);
};