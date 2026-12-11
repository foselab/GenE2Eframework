import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { step1_accessCensusSheetSection } from '../UC3.4/UC3.4_TC1.functions.js';

export const step1_openDetailPage = async (page, reporter) => {
  await step1_accessCensusSheetSection(page, null);

  const censusSheetPage = new CensusSheetPage(page);

  await censusSheetPage.clickAzioneDettaglio();
  await censusSheetPage.waitForDetailPage();

  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Pagina di dettaglio aperta in modalità sola lettura', true);
  }
};

export const step2_tryModifyAreaField = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  await censusSheetPage.detailAreaTab.click();
  await page.waitForLoadState('networkidle').catch(() => {});

  await expect(censusSheetPage.detailAreaNameInput).toBeDisabled({ timeout: 10000 });
  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Campo dati generali area disabilitato, messaggio sola lettura visibile', true);
  }
};

export const step3_verifyNoEditingOptions = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  await expect(censusSheetPage.editOption).not.toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.actionDropdown).not.toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Nessuna opzione di editing disponibile nella pagina di dettaglio', true);
  }
};