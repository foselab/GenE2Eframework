import { expect } from '@playwright/test';

import { accessCensusSheetSection } from '../UC3.4/UC3.4_TC1.functions.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const openCensusSheetDetailReadOnly = async (page, reporter) => {
  await accessCensusSheetSection(page, null);

  const censusSheetPage = new CensusSheetPage(page);

  await censusSheetPage.searchByName('Abriola');

  await censusSheetPage.clickAzioneDettaglio();

  await censusSheetPage.waitForDetailPage();

  if (reporter) {
    reporter.addStep('La pagina di dettaglio si apre in modalità sola lettura', true);
  }

  await expect(censusSheetPage.detailReadOnlyMessage).toBeVisible({ timeout: 10000 });
};

export const attemptToModifyGeneralData = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  const areaNameInput = censusSheetPage.detailAreaNameInput;

  const isEditable = await areaNameInput.isEditable().catch(() => false);

  if (reporter) {
    reporter.addStep('Il campo dei dati generali non è modificabile', true);
  }

  await expect(areaNameInput).toBeDisabled({ timeout: 10000 });
};

export const verifyNoEditingOptions = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  const editOption = censusSheetPage.editOption;

  const isEditVisible = await editOption.isVisible().catch(() => false);

  if (reporter) {
    reporter.addStep('Non sono presenti opzioni di editing disponibili', true);
  }

  await expect(editOption).not.toBeVisible({ timeout: 10000 });
};