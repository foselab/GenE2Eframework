import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

export const logoutWithMultipleSessions = async (page, context, reporter) => {
  const navbarPage = new NavbarPage(page);

  if (reporter) {
    reporter.addStep('Apri più schede del browser con la stessa sessione di login', true);
  }

  await performValidLogin(page, null);

  const page2 = await context.newPage();
  await page2.goto(process.env.E2E_HOME_URL, { waitUntil: 'networkidle', timeout: 20000 });

  if (reporter) {
    reporter.addStep('Effettua il logout da una delle schede', true);
  }

  await navbarPage.clickUserIcon();
  await navbarPage.clickLogout();

  if (reporter) {
    reporter.addStep('Tutte le altre schede non sono più autenticate e richiedono login per accedere', true);
  }

  await expect(page2).toHaveURL(new RegExp(process.env.E2E_LOGIN_URL), { timeout: 10000 });
};