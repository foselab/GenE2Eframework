import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { navigateToCensusSheetSection, sortCensusSheetsByMultipleColumns } from './UC3.1_TC3.functions.js';

test.describe('UC3.1_TC3 - Visualizzazione schede censimento con ordinamento su più colonne', () => {
  test('should sort census sheets by multiple columns', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.1_TC3", "Visualizzazione schede censimento con ordinamento su più colonne");
    
    try {
      await performValidLogin(page, null);
      
      await navigateToCensusSheetSection(page, reporter);
      
      // Verifica che la tabella sia visibile
      await expect(page.locator('table')).toBeVisible({ timeout: 10000 });
      
      await sortCensusSheetsByMultipleColumns(page, ['comune', 'scheda'], reporter);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});