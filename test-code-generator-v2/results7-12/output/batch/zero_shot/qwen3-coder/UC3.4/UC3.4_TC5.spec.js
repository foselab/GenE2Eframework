import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { navigateToCensusSheetSection } from './UC3.4_TC5.functions.js';

import { selectAndCancelAction } from './UC3.4_TC5.functions.js';

test.describe('UC3.4_TC5 - Annullamento dell’azione selezionata', () => {
  test('should cancel selected action correctly', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4_TC5", "Annullamento dell’azione selezionata");
    
    try {
      await performValidLogin(page, null);
      
      await navigateToCensusSheetSection(page, reporter);
      
      // Verify census sheet section is open
      await expect(page).toHaveURL(/censustechsheet/, { timeout: 20000 });
      
      await selectAndCancelAction(page, reporter);
      
      // Verify system cancels action without errors
      // This would depend on the actual implementation of cancellation
      // For now, we just verify that no error occurred during the process
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});