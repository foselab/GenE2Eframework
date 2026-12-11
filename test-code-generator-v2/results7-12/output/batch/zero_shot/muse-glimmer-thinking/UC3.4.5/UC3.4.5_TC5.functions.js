import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { precondition as uc34Precondition } from '../UC3.4/UC3.4_TC1.functions.js';

export const precondition = async (page, reporter) => {
  await uc34Precondition(page, null);
  if (reporter) reporter.addStep('Precondition UC3.4 eseguita', true);
};

export const step1 = async (page, reporter) => {
  const census = new CensusSheetPage(page);
  await census.clickAzioneDettaglio();
  await census.waitForDetailPage();
  await expect(census.detailPodTree).toBeVisible({ timeout: 10000 });
  if (reporter) reporter.addStep('Gerarchia visibile', true);
};

export const step2 = async (page, reporter) => {
  await page.goto(`${process.env.E2E_CTS_URL}/invalid-node-999999`, { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(/invalid-node-999999/);
  if (reporter) reporter.addStep('Navigazione a nodo non esistente eseguita', true);
};

export const step3 = async (page, reporter) => {
  const census = new CensusSheetPage(page);
  await expect(census.detailGeneralDataHeading).toBeHidden({ timeout: 10000 });
  if (reporter) reporter.addStep('Nessun dato relativo al nodo inesistente visualizzato', true);
};