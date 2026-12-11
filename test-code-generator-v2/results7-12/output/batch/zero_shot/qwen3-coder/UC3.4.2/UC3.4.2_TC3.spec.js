import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { navigateToCensusSheetSection } from './UC3.4.2_TC3.functions.js';

import { clickActionsButton } from './UC3.4.2_TC3.functions.js';

import { clickDeleteAction } from './UC3.4.2_TC3.functions.js';

import { confirmDeleteAction } from './UC3.4.2_TC3.functions.js';

test.describe('UC3.4.2_TC3 - Elimina scheda censimento non esistente', () => {
  test('should handle deletion of non-existent census sheet', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.2_TC3", "Elimina scheda censimento non esistente");
    
    try {
      await performValidLogin(page, null);
      
      await navigateToCensusSheetSection(page, reporter);
      
      // Verify census sheet section is open
      await expect(page).toHaveURL(/censustechsheet/, { timeout: 20000 });
      
      await clickActionsButton(page, reporter);
      
      // Verify actions dropdown is visible
      await expect(page.locator('.dropdown-menu')).toBeVisible({ timeout: 10000 });
      
      await clickDeleteAction(page, reporter);
      
      // Verify delete confirmation dialog is shown
      await expect(page.locator('button.swal2-confirm.btn.fw-bold.btn-danger')).toBeVisible({ timeout: 10000 });
      
      await confirmDeleteAction(page, reporter);
      
      // Verify error message is displayed (this would be specific to the implementation)
      // For now, we just verify that the page didn't crash or navigate away
      await expect(page).toHaveURL(/censustechsheet/, { timeout: 20000 });
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});