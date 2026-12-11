import { expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { step1_fillCredentials, step2_clickLogin, step3_verifySuccess } from '../UC1/UC1_TC1.functions.js';

export const step1_accessCensusSheet = async (page, reporter) => {
  await step1_fillCredentials(page, null);
  await step2_clickLogin(page, null);
  await step3_verifySuccess(page, null);
  const sidebarPage = new SidebarPage(page);
  await sidebarPage.clickCensusSheetLink();
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Accedi alla sezione delle schede censimento', true);
  }
};

export const step2_verifyElements = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.actionDropdown).toBeVisible({ timeout: 10000 });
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
  if (reporter) {
    reporter.addStep('Verifica la presenza di tutti gli elementi previsti (tabella, filtri, pulsanti)', true);
  }
};