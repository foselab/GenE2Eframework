import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { step1_fillCredentials, step2_clickLogin, step3_verifySuccess } from '../UC1/UC1_TC1.functions.js';

export const step1_login = async (page, reporter) => {
  await step1_fillCredentials(page, null);
  await step2_clickLogin(page, null);
  await step3_verifySuccess(page, null);
  if (reporter) {
    reporter.addStep('Accedi al sistema come utente registrato', true);
  }
};

export const step2_openMultipleTabs = async (page, reporter) => {
  const context = page.context();
  const newPage = await context.newPage();
  await newPage.goto(process.env.E2E_BASE_URL);
  await newPage.waitForLoadState('networkidle');
  const navbarPage2 = new NavbarPage(newPage);
  await expect(navbarPage2.userIcon).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Apri più schede del browser con la stessa sessione e tutte mostrano il contenuto accessibile', true);
  }
};

export const step3_logoutFromOneTab = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await navbarPage.clickUserIcon();
  await navbarPage.clickLogout();
  if (reporter) {
    reporter.addStep('Effettua il logout da una delle schede', true);
  }
};

export const step4_verifyOtherTabs = async (page, reporter) => {
  const context = page.context();
  const pages = context.pages();
  const secondPage = pages[pages.length - 1];
  await secondPage.goto(process.env.E2E_BASE_URL);
  await secondPage.waitForLoadState('networkidle');
  const navbarPage2 = new NavbarPage(secondPage);
  await expect(navbarPage2.userIcon).not.toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Tutte le altre schede non sono più autenticate e richiedono login per accedere', true);
  }
};