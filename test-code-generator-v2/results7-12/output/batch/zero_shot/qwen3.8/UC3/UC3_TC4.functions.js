import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const verifyCensusSheetElements = async (page, reporter) => {
  if (reporter) {
    reporter.addStep('Accedi alla sezione delle schede censimento', true);
  }
  await performValidLogin(page, null);

  const sidebarPage = new SidebarPage(page);
  const censusSheetPage = new CensusSheetPage(page);

  await sidebarPage.clickCensusSheetLink();
  await censusSheetPage.searchInput.waitFor({ state: 'visible', timeout: 20000 });

  if (reporter) {
    reporter.addStep('Verifica la presenza di tutti gli elementi previsti (es. tabella, filtri, pulsanti)', true);
  }
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.azioniColumn).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.schedaColumn).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.proprietarioColumn).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.comuneColumn).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.statsColumn).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.statoColumn).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.infoColumn).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.creazioneColumn).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.aggiornamentoColumn).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.sottomissioneColumn).toBeVisible({ timeout: 10000 });
};