import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { navigateToCensusSheetSection, performSearchWithSpecialCharacters } from './UC3.2.1_TC4.functions.js';

test.describe('UC3.2.1_TC4 - Ricerca scheda censimento con caratteri speciali nel nome', () => {
  test('should handle special characters in search name correctly', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2.1_TC4", "Ricerca scheda censimento con caratteri speciali nel nome");
    
    try {
      await performValidLogin(page, null);
      
      await navigateToCensusSheetSection(page, reporter);
      
      // Verify search bar is visible
      const censusSheetPage = new CensusSheetPage(page);
      await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
      
      await performSearchWithSpecialCharacters(page, reporter);
      
      // Verify results are displayed (even if empty)
      await expect(await censusSheetPage.hasResults()).toBe(true);
      
      // Verify no error occurred
      const rowsCount = await censusSheetPage.getRowsCount();
      // This test doesn't assert specific results but verifies no crash occurred
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});