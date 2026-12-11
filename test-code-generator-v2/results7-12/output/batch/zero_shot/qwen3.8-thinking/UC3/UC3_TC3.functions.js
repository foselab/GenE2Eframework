import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { step1_fillCredentials, step2_clickLogin, step3_verifySuccess } from '../UC1/UC1_TC1.functions.js';

export const step1_login = async (page, reporter) => {
  await step1_fillCredentials(page, null);
  await step2_clickLogin(page, null);
  await step3_verifySuccess(page, null);
  if (reporter) {
    reporter.addStep('Accedi alla piattaforma e autenticati', true);
  }
};

export const step2_specialCharsUrl = async (page, reporter) => {
  const urlWithSpecialChars = process.env.E2E_CTS_URL + '?param=te%20st%26value%3F';
  await page.goto(urlWithSpecialChars, { waitUntil: 'domcontentloaded', timeout: 30000 });
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Modifica manualmente l\'URL del menù laterale aggiungendo caratteri speciali', true);
  }
};