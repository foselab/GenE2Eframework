import { expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import {
  step1_accessCensusSheetSection,
  step2_clickActionsButton
} from '../UC3.4/UC3.4_TC1.functions.js';

export const step1_precondition = async (page, reporter) => {
  await step1_accessCensusSheetSection(page, null);
  await step2_clickActionsButton(page, null);

  if (reporter) {
    reporter.addStep('Precondizione UC3.4 soddisfatta: palette azioni visibile', true);
  }
};

export const step2_selectDownload = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    censusSheetPage.clickAzioneDownload()
  ]);

  const suggestedFilename = download.suggestedFilename();
  expect(suggestedFilename.length).toBeGreaterThan(0);

  if (reporter) {
    reporter.addStep(`Download avviato: file "${suggestedFilename}"`, true);
  }

  return download;
};

export const step3_verifyDownload = async (page, reporter, download) => {
  const filePath = await download.path();
  expect(filePath).toBeTruthy();

  if (reporter) {
    reporter.addStep(`File scaricato correttamente: ${filePath}`, true);
  }
};