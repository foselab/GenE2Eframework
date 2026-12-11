import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { navigateToCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import {
  clickUploadButton,
  uploadInvalidFile,
  clickUploadApplyButton
} from './UC3.3_TC2.functions.js';

test.describe('UC3.3_TC2 - Caricamento scheda censimento con formato non supportato', () => {
  test('should show error for unsupported file format', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.3_TC2", "Caricamento scheda censimento con formato non supportato");
    
    try {
      await performValidLogin(page, null);
      
      await navigateToCensusSheetSection(page, reporter);
      
      await clickUploadButton(page, reporter);
      
      await uploadInvalidFile(page, reporter);
      
      await clickUploadApplyButton(page, reporter);
      
      // Verify error message for unsupported format
      const errorMessage = page.getByText('Formato file non supportato', { exact: true });
      await expect(errorMessage).toBeVisible({ timeout: 10000 });
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});