import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { performLogin } from '../UC1/UC1_TC1.functions.js';

export const performLogout = async (page, reporter) => {
  await performLogin(page, null);

  const navbarPage = new NavbarPage(page);

  await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('La dashboard dell\'utente è visualizzata con la sessione attiva', true);
  }

  await navbarPage.clickUserIcon();
  await navbarPage.clickLogout();

  await page.waitForURL(process.env.E2E_BASE_URL, { timeout: 20000 });

  if (reporter) {
    reporter.addStep('Il logout è avviato e la pagina di accesso è caricata', true);
  }

  await expect(navbarPage.userIcon).not.toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('La sessione è terminata e il menu utente non è più visibile', true);
  }
};
