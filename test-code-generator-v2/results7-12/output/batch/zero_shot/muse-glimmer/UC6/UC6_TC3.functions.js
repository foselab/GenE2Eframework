import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { expect } from '@playwright/test';

export const uc6Tc3Steps = async (page, reporter, context) => {
  if (reporter) reporter.addStep('Precondition: UC1', true);
  await loginWithValidCredentials(page, null);

  const navbar1 = new NavbarPage(page);
  await navbar1.waitForUserMenu();
  await expect(navbar1.userIcon).toBeVisible({ timeout: 10000 });

  const secondPage = await page.context().newPage();
  await secondPage.goto(process.env.E2E_HOME_URL || process.env.E2E_BASE_URL);
  const navbar2 = new NavbarPage(secondPage);
  await expect(navbar2.userIcon).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Apri più schede del browser con la stessa sessione di login', true);
  if (reporter) reporter.addStep('Tutte le schede mostrano il contenuto accessibile all’utente', true);

  await navbar1.clickUserIcon();
  await navbar1.clickLogout();
  if (reporter) reporter.addStep('Effettua il logout da una delle schede', true);

  await expect(secondPage).toHaveURL(/login/i, { timeout: 10000 });
  if (reporter) reporter.addStep('Tutte le altre schede non sono più autenticate e richiedono login per accedere', true);
  await secondPage.close();
};