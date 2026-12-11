import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { navigateToCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import {
  clickUploadButton,
  clickUploadApplyButton
} from './UC3.3_TC4.functions.js';

test.describe('UC3.3_TC4 - Caricamento scheda censimento senza selezionare file', () => {
  test('should show error when no file is selected', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.3_TC4", "Caricamento scheda censimento senza selezionare file");
    
    try {
      await performValidLogin(page, null);
      
      await navigateToCensusSheetSection(page, reporter);
      
      await clickUploadButton(page, reporter);
      
      await clickUploadApplyButton(page, reporter);
      
      // Verify error message for missing file
      const errorMessage = page.getByText('Seleziona un file', { exact: true });
      await expect(errorMessage).toBeVisible({ timeout: 10000 });
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});