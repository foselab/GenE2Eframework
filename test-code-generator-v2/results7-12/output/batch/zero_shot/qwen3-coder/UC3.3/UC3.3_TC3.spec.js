import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { navigateToCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import {
  clickUploadButton,
  uploadLargeFile,
  clickUploadApplyButton
} from './UC3.3_TC3.functions.js';

test.describe('UC3.3_TC3 - Caricamento scheda censimento con dimensione file eccessiva', () => {
  test('should show error for oversized file', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.3_TC3", "Caricamento scheda censimento con dimensione file eccessiva");
    
    try {
      await performValidLogin(page, null);
      
      await navigateToCensusSheetSection(page, reporter);
      
      await clickUploadButton(page, reporter);
      
      await uploadLargeFile(page, reporter);
      
      await clickUploadApplyButton(page, reporter);
      
      // Verify error message for oversized file
      const errorMessage = page.getByText('Dimensione massima superata', { exact: true });
      await expect(errorMessage).toBeVisible({ timeout: 10000 });
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});