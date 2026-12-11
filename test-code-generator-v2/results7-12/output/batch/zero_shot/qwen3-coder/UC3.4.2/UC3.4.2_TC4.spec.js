import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { navigateToCensusSheetSection } from './UC3.4.2_TC4.functions.js';

import { clickActionsButton } from './UC3.4.2_TC4.functions.js';

import { clickDeleteAction } from './UC3.4.2_TC4.functions.js';

import { confirmDeleteAction } from './UC3.4.2_TC4.functions.js';

test.describe('UC3.4.2_TC4 - Boundary test: eliminazione di più schede contemporaneamente', () => {
  test('should handle multiple census sheet deletions', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.2_TC4", "Boundary test: eliminazione di più schede contemporaneamente");
    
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
      
      // Verify success message is displayed
      await expect(page.locator('.swal2-html-container').filter({ hasText: "E' stato eliminato" })).toBeVisible({ timeout: 10000 });
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});