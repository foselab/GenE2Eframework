import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

export const logoutWithExpiredSession = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);

  if (reporter) {
    reporter.addStep('Lascia inattiva la sessione fino a quando non scade', true);
  }

  await performValidLogin(page, null);
  await page.waitForTimeout(60000);

  if (reporter) {
    reporter.addStep('Tenta di effettuare il logout', true);
  }

  await expect(page).toHaveURL(new RegExp(process.env.E2E_LOGIN_URL), { timeout: 10000 });
};