import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { navigateToCensusSheetSection, performSearchWithNonExistentName } from './UC3.2.1_TC2.functions.js';

test.describe('UC3.2.1_TC2 - Ricerca scheda censimento con nome non esistente', () => {
  test('should display no results message when searching for a non-existent name', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2.1_TC2", "Ricerca scheda censimento con nome non esistente");
    
    try {
      await performValidLogin(page, null);
      
      await navigateToCensusSheetSection(page, reporter);
      
      // Verify search bar is visible
      const censusSheetPage = new CensusSheetPage(page);
      await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
      
      await performSearchWithNonExistentName(page, reporter);
      
      // Verify no results message is displayed
      const rowsCount = await censusSheetPage.getRowsCount();
      expect(rowsCount).toBe(0);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});