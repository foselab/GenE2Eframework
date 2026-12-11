import { test, expect } from '@playwright/test';

import { SidebarPage } from '../../models/page_object_models/sidebar_page.js';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

export const openCensusSheetPageWithSpecialChars = async (page, reporter) => {
  const sidebarPage = new SidebarPage(page);
  await sidebarPage.clickCensusSheetLink();
  const censusSheetPage = new CensusSheetPage(page);
  await page.goto(process.env.E2E_CTS_URL + '?special=chars', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await censusSheetPage.open();
  if (reporter) {
    reporter.addStep('Open census sheet page with special chars', true);
  }
};

export const verifyCensusSheetPageOpenedWithSpecialChars = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify census sheet page opened with special chars', true);
  }
};