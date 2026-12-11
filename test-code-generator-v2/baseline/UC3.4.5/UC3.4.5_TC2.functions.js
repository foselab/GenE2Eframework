import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { openCensusSheetSection } from '../UC3.4/UC3.4_TC1.functions.js';

export const openDetailPage = async (page, reporter) => {
  await openCensusSheetSection(page, null);

  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.clickAzioniButton();
  await censusSheetPage.clickAzioneDettaglio();
  await censusSheetPage.waitForDetailPage();

  await expect(page).toHaveURL(/censustechsheet\//, { timeout: 20000 });
  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 20000 });

  if (reporter) {
    reporter.addStep('La pagina di dettaglio è aperta in modalità sola lettura', true);
  }
};

export const attemptToModifyGeneralData = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  await expect(censusSheetPage.detailAreaNameInput).not.toBeEditable({ timeout: 10000 });
  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Il campo dell\'area non è modificabile e il messaggio di sola lettura è visibile', true);
  }
};

export const verifyNoEditingOptions = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  await expect(censusSheetPage.editOption).not.toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.deleteOption).not.toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('Non sono presenti opzioni di modifica della scheda', true);
  }
};
