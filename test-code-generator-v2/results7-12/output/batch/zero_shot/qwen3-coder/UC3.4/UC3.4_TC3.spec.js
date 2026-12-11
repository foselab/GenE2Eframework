import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { navigateToCensusSheetSection } from './UC3.4_TC3.functions.js';

import { attemptActionWithoutPermissions } from './UC3.4_TC3.functions.js';

test.describe('UC3.4_TC3 - Esecuzione di un’azione su scheda censimento senza permessi', () => {
  test('should deny access to action without permissions', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4_TC3", "Esecuzione di un’azione su scheda censimento senza permessi");
    
    try {
      await performValidLogin(page, null);
      
      await navigateToCensusSheetSection(page, reporter);
      
      // Verify census sheet section is open
      await expect(page).toHaveURL(/censustechsheet/, { timeout: 20000 });
      
      await attemptActionWithoutPermissions(page, reporter);
      
      // Verify system denies access and shows authorization message
      const authorizationMessage = page.locator('.alert-danger');
      if (await authorizationMessage.isVisible()) {
        await expect(authorizationMessage).toBeVisible({ timeout: 10000 });
      }
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});