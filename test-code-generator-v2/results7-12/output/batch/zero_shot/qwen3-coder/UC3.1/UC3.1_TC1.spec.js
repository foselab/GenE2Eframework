import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { navigateToCensusSheetSection, sortCensusSheetsByColumn, scrollHorizontally } from './UC3.1_TC1.functions.js';

test.describe('UC3.1_TC1 - Visualizzazione schede censimento con dati validi e ordinamento', () => {
  test('should display census sheets with valid data and sorting', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.1_TC1", "Visualizzazione schede censimento con dati validi e ordinamento");
    
    try {
      await performValidLogin(page, null);
      
      await navigateToCensusSheetSection(page, reporter);
      
      // Verifica che la tabella sia visibile
      await expect(page.locator('table')).toBeVisible({ timeout: 10000 });
      
      await sortCensusSheetsByColumn(page, 'scheda', reporter);
      
      await sortCensusSheetsByColumn(page, 'comune', reporter);
      
      await scrollHorizontally(page, reporter);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});