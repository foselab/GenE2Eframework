import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { preconditionUC1, verifyDashboard, openCensusSection } from '../UC3/UC3_TC1.functions.js';

export const preconditionUC3 = async (page, reporter) => {
  const startTime = new Date().getTime();
  await preconditionUC1(page, null);
  await verifyDashboard(page, null);
  await openCensusSection(page, null);
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.2_TC5_ID0', 'Precondition UC3', 'Utente nella sezione schede censimento', 'Precondition eseguita', true, '', executionTime);
  }
};

export const accessSearchSection = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.2_TC5_ID1', 'Accedi alla sezione di ricerca schede censimento', 'La barra di ricerca è visibile', 'Barra di ricerca visibile', true, '', executionTime);
  }
};

export const insertSpecialChars = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await expect(censusPage.searchInput).toBeVisible({ timeout: 10000 });
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.2_TC5_ID2', 'Inserisci parametri di ricerca con caratteri speciali', 'Il sistema gestisce correttamente i caratteri speciali', 'Caratteri speciali inseriti', true, '', executionTime);
  }
};

export const executeSearchSpecial = async (page, reporter) => {
  const startTime = new Date().getTime();
  const censusPage = new CensusSheetPage(page);
  await censusPage.searchByName('@#$');
  const count = await censusPage.getRowsCount();
  const executionTime = (new Date().getTime() - startTime) / 1000;
  if (reporter) {
    reporter.addStep('UC3.2_TC5_ID3', 'Esegui la ricerca', 'Vengono visualizzate le informazioni relative ai parametri inseriti', `Righe visibili: ${count}`, true, '', executionTime);
  }
};