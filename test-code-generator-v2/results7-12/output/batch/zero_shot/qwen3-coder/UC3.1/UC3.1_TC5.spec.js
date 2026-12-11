import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { navigateToCensusSheetSection, performSearch } from './UC3.1_TC5.functions.js';

test.describe('UC3.1_TC5 - Visualizzazione schede censimento con ricerca', () => {
  test('should display census sheets with search results', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.1_TC5", "Visualizzazione schede censimento con ricerca");
    
    try {
      await performValidLogin(page, null);
      
      await navigateToCensusSheetSection(page, reporter);
      
      // Verifica che la tabella sia visibile
      await expect(page.locator('table')).toBeVisible({ timeout: 10000 });
      
      await performSearch(page, 'Abriola', reporter);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});