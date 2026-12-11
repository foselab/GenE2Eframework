import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { navigateToCensusSheetSection, performSearchWithValidParameters } from './UC3.2.1_TC1.functions.js';

test.describe('UC3.2.1_TC1 - Ricerca scheda censimento per nome con risultati validi', () => {
  test('should search with valid parameters and display results correctly', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2.1_TC1", "Ricerca scheda censimento per nome con risultati validi");
    
    try {
      await performValidLogin(page, null);
      
      await navigateToCensusSheetSection(page, reporter);
      
      // Verify search bar is visible
      const censusSheetPage = new CensusSheetPage(page);
      await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
      
      await performSearchWithValidParameters(page, reporter);
      
      // Verify results are displayed
      await expect(await censusSheetPage.hasResults()).toBe(true);
      
      // Verify details are displayed
      const rowsCount = await censusSheetPage.getRowsCount();
      expect(rowsCount).toBeGreaterThan(0);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});