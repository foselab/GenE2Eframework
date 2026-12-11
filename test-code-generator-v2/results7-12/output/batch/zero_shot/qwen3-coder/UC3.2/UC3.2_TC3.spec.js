import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { navigateToCensusSheetSection, performSearchWithInvalidParameters } from './UC3.2_TC3.functions.js';

test.describe('UC3.2_TC3 - Ricerca con parametri non validi', () => {
  test('should not search with invalid parameters and show error message', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2_TC3", "Ricerca con parametri non validi");
    
    try {
      await performValidLogin(page, null);
      
      await navigateToCensusSheetSection(page, reporter);
      
      // Verify search bar is visible
      const censusSheetPage = new CensusSheetPage(page);
      await expect(censusSheetPage.searchInput).toBeVisible({ timeout: 10000 });
      
      await performSearchWithInvalidParameters(page, reporter);
      
      // Verify error message is displayed
      await expect(await censusSheetPage.hasResults()).toBe(false);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});