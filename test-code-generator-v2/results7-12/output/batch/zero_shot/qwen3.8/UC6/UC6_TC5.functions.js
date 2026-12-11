import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

export const logoutFromDifferentDevice = async (page, context, reporter) => {
  const navbarPage = new NavbarPage(page);

  if (reporter) {
    reporter.addStep('Accedi al sistema da un dispositivo (es. computer)', true);
  }

  await performValidLogin(page, null);

  if (reporter) {
    reporter.addStep('Effettua il login da un altro dispositivo (es. smartphone) e tenta di eseguire il logout', true);
  }

  const page2 = await context.newPage();
  await page2.goto(process.env.E2E_LOGIN_URL, { waitUntil: 'networkidle', timeout: 20000 });
  
  const navbarPage2 = new NavbarPage(page2);
  await navbarPage2.clickUserIcon();
  await navbarPage2.clickLogout();

  if (reporter) {
    reporter.addStep('Il sistema riconosce la richiesta di logout indipendentemente dal dispositivo utilizzato', true);
  }

  await expect(page).toHaveURL(new RegExp(process.env.E2E_LOGIN_URL), { timeout: 10000 });
};