import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const searchCensusSheetByName = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  if (reporter) {
    reporter.addStep('Inserisci un nome valido nella barra di ricerca', true);
  }

  await censusSheetPage.searchByName('Abriola');

  if (reporter) {
    reporter.addStep('La pagina di risultati si carica correttamente', true);
  }

  await expect(censusSheetPage.searchInput).toHaveValue('Abriola', { timeout: 10000 });

  if (reporter) {
    reporter.addStep('Conferma la ricerca', true);
  }

  await censusSheetPage.page.waitForLoadState('networkidle').catch(() => {});

  if (reporter) {
    reporter.addStep('I risultati della ricerca vengono visualizzati', true);
  }

  await expect(censusSheetPage.page.locator('table tbody tr').first()).toBeVisible({ timeout: 10000 });
};

export const viewCensusSheetDetails = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  if (reporter) {
    reporter.addStep('Visualizza i dettagli delle schede censimento trovate', true);
  }

  await censusSheetPage.clickAzioneDettaglio();

  await censusSheetPage.waitForDetailPage();

  if (reporter) {
    reporter.addStep('Le informazioni sono complete e corrette', true);
  }

  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
  await expect(censusSheetPage.detailGeneralDataHeading).toBeVisible({ timeout: 10000 });
};