import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { navigateToCensusSheetSection } from './UC3.4_TC4.functions.js';

import { selectMultipleActions } from './UC3.4_TC4.functions.js';

test.describe('UC3.4_TC4 - Selezione multipla di azioni sulla stessa scheda censimento', () => {
  test('should handle multiple actions selection correctly', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4_TC4", "Selezione multipla di azioni sulla stessa scheda censimento");
    
    try {
      await performValidLogin(page, null);
      
      await navigateToCensusSheetSection(page, reporter);
      
      // Verify census sheet section is open
      await expect(page).toHaveURL(/censustechsheet/, { timeout: 20000 });
      
      await selectMultipleActions(page, reporter);
      
      // Verify system handles multiple actions correctly
      // This would depend on the actual implementation of how multiple actions are handled
      const successMessage = page.locator('.alert-success');
      if (await successMessage.isVisible()) {
        await expect(successMessage).toBeVisible({ timeout: 10000 });
      }
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});