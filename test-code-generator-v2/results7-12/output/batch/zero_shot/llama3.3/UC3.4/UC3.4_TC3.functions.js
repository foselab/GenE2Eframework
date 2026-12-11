import { test, expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

export const openCensusSheetPageWithLimitedUser = async (page, reporter) => {
  await loginWithValidCredentials(page, null);
  const censusSheetPage = new CensusSheetPage(page);
  await censusSheetPage.open();
  if (reporter) {
    reporter.addStep('Open census sheet page with limited user', true);
  }
};

export const verifyLimitedUserAccess = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.actionDropdown).not.toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify limited user access', true);
  }
};