import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { step1_fillCredentials, step2_clickLogin, step3_verifySuccess } from '../UC1/UC1_TC1.functions.js';

export const step1_loginFirstDevice = async (page, reporter) => {
  await step1_fillCredentials(page, null);
  await step2_clickLogin(page, null);
  await step3_verifySuccess(page, null);
  if (reporter) {
    reporter.addStep('Accedi al sistema da un dispositivo e la sessione viene avviata', true);
  }
};

export const step2_loginSecondDevice = async (page, reporter) => {
  const browser = page.context().browser();
  const newContext = await browser.newContext();
  const newPage = await newContext.newPage();
  await step1_fillCredentials(newPage, null);
  await step2_clickLogin(newPage, null);
  await step3_verifySuccess(newPage, null);
  if (reporter) {
    reporter.addStep('Effettua il login da un altro dispositivo', true);
  }
};

export const step3_logoutSecondDevice = async (page, reporter) => {
  const browser = page.context().browser();
  const contexts = browser.contexts();
  const secondContext = contexts[contexts.length - 1];
  const secondPage = secondContext.pages()[0];
  const navbarPage = new NavbarPage(secondPage);
  await navbarPage.clickUserIcon();
  await navbarPage.clickLogout();
  if (reporter) {
    reporter.addStep('Tenta di eseguire il logout dal secondo dispositivo', true);
  }
};

export const step4_verifyFirstDevice = async (page, reporter) => {
  await page.goto(process.env.E2E_BASE_URL);
  await page.waitForLoadState('networkidle');
  const navbarPage = new NavbarPage(page);
  await expect(navbarPage.userIcon).not.toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Il sistema riconosce la richiesta di logout indipendentemente dal dispositivo utilizzato', true);
  }
};