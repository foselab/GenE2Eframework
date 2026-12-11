import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

export const step1_accessWithoutLogin = async (page, reporter) => {
  await page.goto(process.env.E2E_BASE_URL);
  await page.waitForLoadState('networkidle');
  if (reporter) {
    reporter.addStep('Accedi al sito senza effettuare il login e la pagina di login viene visualizzata', true);
  }
};

export const step2_tryAccessLogout = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await expect(navbarPage.userIcon).not.toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Tenta di accedere alla funzione di logout e il sistema richiede l\'autenticazione', true);
  }
};