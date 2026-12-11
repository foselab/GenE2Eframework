import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { navigateToCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import {
  clickUploadButton,
  uploadValidSheet,
  clickUploadApplyButton,
  waitForUploadSuccess
} from './UC3.3_TC1.functions.js';

test.describe('UC3.3_TC1 - Caricamento scheda censimento con dati validi e formato supportato', () => {
  test('should upload a valid census sheet successfully', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.3_TC1", "Caricamento scheda censimento con dati validi e formato supportato");
    
    try {
      await performValidLogin(page, null);
      
      await navigateToCensusSheetSection(page, reporter);
      
      await clickUploadButton(page, reporter);
      
      await uploadValidSheet(page, reporter);
      
      await clickUploadApplyButton(page, reporter);
      
      await waitForUploadSuccess(page, reporter);
      
      // Verify upload success
      const censusSheetPageUpload = new CensusSheetPageUpload(page);
      await expect(censusSheetPageUpload.uploadSuccessMessage).toBeVisible({ timeout: 10000 });
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});