import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { accessCensusSearchSection } from '../UC3.2/UC3.2_TC1.functions.js';

export const preconditionAccessCensusSearch = async (page, reporter) => {
  await accessCensusSearchSection(page, null);

  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });

  if (reporter) {
    reporter.addStep('La barra di ricerca è visibile nella sezione schede censimento', true);
  }
};

export const step1InsertValidName = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  await censusSheetPage.searchByName('Abriola');
  await expect(censusSheetPage.searchInput).toHaveValue('Abriola', { timeout: 10000 });

  if (reporter) {
    reporter.addStep('La ricerca per il nome Abriola è avviata e la pagina dei risultati è caricata', true);
  }
};

export const step2ConfirmSearch = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  await expect.poll(() => censusSheetPage.getRowsCount(), { timeout: 10000 }).toBeGreaterThan(0);

  if (reporter) {
    reporter.addStep('I risultati della ricerca sono visualizzati', true);
  }
};

export const step3ViewSheetDetails = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  await censusSheetPage.clickAzioniButton();
  await censusSheetPage.clickAzioneDettaglio();

  await expect(page).toHaveURL(/censustechsheet\//, { timeout: 20000 });
  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 20000 });

  if (reporter) {
    reporter.addStep('Il dettaglio della scheda è aperto con i dati completi', true);
  }
};
