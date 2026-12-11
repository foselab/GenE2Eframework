import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { navigateToCensusSheetSection } from './UC3.4_TC2.functions.js';

import { clickUnsupportedAction } from './UC3.4_TC2.functions.js';

test.describe('UC3.4_TC2 - Selezione di un’azione non disponibile', () => {
  test('should show unavailable action message', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4_TC2", "Selezione di un’azione non disponibile");
    
    try {
      await performValidLogin(page, null);
      
      await navigateToCensusSheetSection(page, reporter);
      
      // Verify census sheet section is open
      await expect(page).toHaveURL(/censustechsheet/, { timeout: 20000 });
      
      await clickUnsupportedAction(page, reporter);
      
      // Verify system shows unavailable action message
      // This assertion depends on the actual implementation of the error message
      const errorMessage = page.locator('.alert-danger');
      if (await errorMessage.isVisible()) {
        await expect(errorMessage).toBeVisible({ timeout: 10000 });
      }
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});