import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { manuallyModifyUrlWithSpecialCharacters } from './UC3_TC3.functions.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

test.describe('UC3_TC3 - Selezione della sezione tramite menù laterale con caratteri speciali nel percorso', () => {
  test('should handle special characters in URL correctly', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3_TC3", "Selezione della sezione tramite menù laterale con caratteri speciali nel percorso");
    
    try {
      await performValidLogin(page, null);
      
      await manuallyModifyUrlWithSpecialCharacters(page, reporter);
      
      // Verify census sheet section is open despite special characters
      await expect(page).toHaveURL(/censustechsheet/, { timeout: 20000 });
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});