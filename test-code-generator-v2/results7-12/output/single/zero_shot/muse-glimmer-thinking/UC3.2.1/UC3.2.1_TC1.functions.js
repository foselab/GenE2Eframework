import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { ensurePreconditionUC3, insertSearchParameters, executeSearch } from '../UC3.2/UC3.2_TC1.functions.js';

export const ensurePreconditionUC3_1 = async (page, reporter) => {
  await ensurePreconditionUC3(page, null);
  if (reporter) {
    reporter.addStep('Precondition UC3.2 eseguita', true);
  }
};

export const insertValidName = async (page, reporter) => {
  await insertSearchParameters(page, null);
  if (reporter) {
    reporter.addStep('Nome valido inserito nella barra di ricerca', true);
  }
};

export const confirmSearch = async (page, reporter) => {
  await executeSearch(page, null);
  if (reporter) {
    reporter.addStep('Risultati della ricerca visualizzati', true);
  }
};

export const viewDetails = async (page, reporter) => {
  const censusPage = new CensusSheetPage(page);
  await censusPage.clickAzioneDettaglio();
  await censusPage.waitForDetailPage();
  await expect(censusPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
  await expect(censusPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Dettagli schede censimento visualizzati con informazioni complete e corrette', true);
  }
};