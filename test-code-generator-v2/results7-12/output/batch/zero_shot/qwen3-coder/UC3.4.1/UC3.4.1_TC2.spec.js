import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } = '../UC1/UC1_TC1.functions.js';

import { navigateToCensusSheetSection } from './UC3.4.1_TC2.functions.js';

import { clickActionsButton } from './UC3.4.1_TC2.functions.js';

import { clickAzioneDownload } from './UC3.4.1_TC2.functions.js';

test.describe('UC3.4.1_TC2 - Download scheda censimento senza selezionare il file', () => {
  test('should not download census sheet without selecting file', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.1_TC2", "Download scheda censimento senza selezionare il file");
    
    try {
      await performValidLogin(page, null);
      
      await navigateToCensusSheetSection(page, reporter);
      
      // Verify census sheet section is open
      await expect(page).toHaveURL(/censustechsheet/, { timeout: 20000 });
      
      await clickActionsButton(page, reporter);
      
      await clickAzioneDownload(page, reporter);
      
      // Wait for error message
      const errorMessage = page.locator('.swal2-html-container').filter({ hasText: "Seleziona una scheda" }).first();
      await expect(errorMessage).toBeVisible({ timeout: 10000 });
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});