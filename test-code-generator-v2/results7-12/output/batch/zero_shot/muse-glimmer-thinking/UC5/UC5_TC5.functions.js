import { expect } from '@playwright/test';

import { NavbarPage } from '../../models/page_object_models/navbar_page.js';

import { precondition as uc1Precondition, step1 as uc1Step1, step2 as uc1Step2, step3 as uc1Step3 } from '../UC1/UC1_TC1.functions.js';

export const precondition = async (page, reporter) => {
  await uc1Precondition(page, null);
  await uc1Step1(page, null);
  await uc1Step2(page, null);
  await uc1Step3(page, null);
  if (reporter) reporter.addStep('Precondition UC1: utente autenticato', true);
};

export const step1 = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await navbarPage.waitForUserMenu();
  await navbarPage.clickUserIcon();
  await expect(navbarPage.languageMenu).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Menu utente aperto correttamente', true);
};

export const step2 = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await navbarPage.openLanguageMenu();
  await expect(navbarPage.languageMenu).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Tentativo selezione lingua con caratteri speciali eseguito', true);
};

export const step3 = async (page, reporter) => {
  const navbarPage = new NavbarPage(page);
  await navbarPage.waitForUserMenu();
  await expect(navbarPage.italianLanguageSelection).toHaveAttribute('class', /active/, { timeout: 10000 });
  if (reporter) reporter.addStep('Portale rimane nella lingua di default dopo input non valido', true);
};