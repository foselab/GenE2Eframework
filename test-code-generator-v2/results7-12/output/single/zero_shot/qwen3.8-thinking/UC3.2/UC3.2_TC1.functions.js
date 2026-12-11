import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import {
  step1_loginAndVerifyDashboard,
  step2_openCensusSheetSection
} from '../UC3/UC3_TC1.functions.js';

export const step1_accessCensusSheetSearch = async (page, reporter) => {
  await step1_loginAndVerifyDashboard(page, null);
  await step2_openCensusSheetSection(page, null);

  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Barra di ricerca visibile nella sezione schede censimento', true);
  }
};

export const step2_enterValidSearchParameters = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.searchInput.click();
  await censusSheetPage.searchInput.fill('Abriola');

  if (reporter) {
    reporter.addStep('Parametri di ricerca validi inseriti: nome "Abriola"', true);
  }
};

export const step3_executeSearchAndVerifyResults = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.searchInput.press('Enter');
  await censusSheetPage.page.waitForLoadState('networkidle').catch(() => {});

  const hasResults = await censusSheetPage.hasResults();
  expect(hasResults).toBe(true);

  if (reporter) {
    reporter.addStep('Ricerca eseguita con successo, informazioni relative ai parametri visualizzate', true);
  }
};