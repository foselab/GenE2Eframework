import { test, expect } from '@playwright/test';

import { CensusSheetPage } from '../../models/page_object_models/census_sheet_page.js';

export const tryAccessWithoutLogin = async (page, reporter) => {
  const censusSheetPage = new CensusSheetPage(page);
  await page.goto(process.env.E2E_CTS_URL, { waitUntil: 'domcontentloaded', timeout: 30000 });
  if (reporter) {
    reporter.addStep('Try access without login', true);
  }
};

export const verifyAccessDenied = async (page, reporter) => {
  await expect(page).toHaveURL(/login/, { timeout: 10000 });
  if (reporter) {
    reporter.addStep('Verify access denied', true);
  }
};