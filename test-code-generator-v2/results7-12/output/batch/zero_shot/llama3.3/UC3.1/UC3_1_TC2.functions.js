import { test, expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

export const openCensusSheetPageWithoutData = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.open();
  if (reporter) {
    reporter.addStep('Open census sheet page without data', true);
  }
};

export const verifyNoDataMessage = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  const noDataMessage = await page.locator('text="Nessun dato disponibile"').isVisible();
  await expect(noDataMessage).toBe(true);
  if (reporter) {
    reporter.addStep('Verify no data message', true);
  }
};