import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { navigateToCensusSheetSection } from './UC3.4.1_TC4.functions.js';

import { clickActionsButton } from './UC3.4.1_TC4.functions.js';

import { clickAzioneDownload } from './UC3.4.1_TC4.functions.js';

test.describe('UC3.4.1_TC4 - Download scheda censimento con caratteri speciali nel nome', () => {
  test('should download census sheet with special characters in filename', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.1_TC4", "Download scheda censimento con caratteri speciali nel nome");
    
    try {
      await performValidLogin(page, null);
      
      await navigateToCensusSheetSection(page, reporter);
      
      // Verify census sheet section is open
      await expect(page).toHaveURL(/censustechsheet/, { timeout: 20000 });
      
      await clickActionsButton(page, reporter);
      
      await clickAzioneDownload(page, reporter);
      
      // Wait for download to complete
      const downloadPromise = page.waitForEvent('download');
      await page.getByRole('button', { name: 'OK' }).click();
      const download = await downloadPromise;
      
      // Verify file was downloaded
      expect(download.suggestedFilename()).toContain('.pdf');
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});