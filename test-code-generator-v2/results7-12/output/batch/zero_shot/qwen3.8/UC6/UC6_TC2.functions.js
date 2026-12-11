import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

export const attemptLogoutWithoutAuth = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);

  if (reporter) {
    reporter.addStep('Accedi al sito senza effettuare il login', true);
  }

  await page.goto(process.env.E2E_LOGIN_URL, { waitUntil: 'networkidle', timeout: 20000 });

  if (reporter) {
    reporter.addStep('Tenta di accedere alla funzione di logout', true);
  }

  await expect(navbarPage.userIcon).not.toBeVisible({ timeout: 10000 });
};