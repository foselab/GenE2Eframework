import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { navigateToCensusSheetSection } from './UC3.4.1_TC5.functions.js';

import { clickActionsButton } from './UC3.4.1_TC5.functions.js';

import { clickAzioneDownload } from './UC3.4.1_TC5.functions.js';

test.describe('UC3.4.1_TC5 - Download scheda censimento interrotto', () => {
  test('should handle interrupted census sheet download', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.1_TC5", "Download scheda censimento interrotto");
    
    try {
      await performValidLogin(page, null);
      
      await navigateToCensusSheetSection(page, reporter);
      
      // Verify census sheet section is open
      await expect(page).toHaveURL(/censustechsheet/, { timeout: 20000 });
      
      await clickActionsButton(page, reporter);
      
      await clickAzioneDownload(page, reporter);
      
      // Wait for error message
      const errorMessage = page.locator('.swal2-html-container').filter({ hasText: "Errore durante il download" }).first();
      await expect(errorMessage).toBeVisible({ timeout: 10000 });
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});