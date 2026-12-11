import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { LoginPage } from '../../models/page_object_models/login_page.js';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

export const performValidLogin = async (page, reporter) => {
  const loginPage = new LoginPage(page);
  const navbarPage = new NavbarPage(page);

  if (reporter) {
    reporter.addStep('Inserisci le credenziali corrette nel form di login', true);
  }

  await loginPage.login(process.env.EMAIL, process.env.PASSWORD);

  if (reporter) {
    reporter.addStep('Clicca il tasto "Login"', true);
  }

  await loginPage.waitForAuthentication();

  if (reporter) {
    reporter.addStep('Visualizza il messaggio di operazione completata con successo', true);
  }

  await expect(navbarPage.userIcon).toBeVisible({ timeout: 10000 });
};