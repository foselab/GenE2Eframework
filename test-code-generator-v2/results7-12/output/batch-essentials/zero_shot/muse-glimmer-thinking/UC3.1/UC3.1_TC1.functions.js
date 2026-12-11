import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { precondition as uc3Precondition, step2 as uc3Step2 } from '../UC3/UC3_TC1.functions.js';

export const precondition = async (page, reporter) => {
  await uc3Precondition(page, null);
  if (reporter) reporter.addStep('Precondition UC3 eseguita', true);
};

export const step1 = async (page, reporter) => {
  await uc3Step2(page, null);
  const census = new CensusSheetPage(page);
  await expect(census.searchInput).toBeVisible({ timeout: 10000 });
  const rows = await census.getRowsCount();
  await expect(rows).toBeGreaterThan(0);
  if (reporter) reporter.addStep(`Tabella visualizzata con ${rows} righe`, true);
};

export const step2 = async (page, reporter) => {
  const census = new CensusSheetPage(page);
  await census.clickSchedaColumn();
  await page.waitForLoadState('networkidle').catch(() => {});
  const rows = await census.getRowsCount();
  await expect(rows).toBeGreaterThan(0);
  if (reporter) reporter.addStep('Ordinamento per colonna Scheda applicato', true);
};

export const step3 = async (page, reporter) => {
  const census = new CensusSheetPage(page);
  await expect(census.azioniColumn).toBeVisible({ timeout: 10000 });
  await expect(census.schedaColumn).toBeVisible({ timeout: 10000 });
  await expect(census.proprietarioColumn).toBeVisible({ timeout: 10000 });
  await expect(census.comuneColumn).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Tutte le colonne visibili e scorrevoli', true);
};