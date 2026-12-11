import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { navigateToCensusSheetSection } from './UC3.4.5_TC3.functions.js';

import { clickDetailActionForPartialData } from './UC3.4.5_TC3.functions.js';

import { verifyPartialDataMessage } from './UC3.4.5_TC3.functions.js';

import { verifyErrorMessageVisibility } from './UC3.4.5_TC3.functions.js';

import { verifyAddDataOptions } from './UC3.4.5_TC3.functions.js';

test.describe('UC3.4.5_TC3 - Visualizzazione dettaglio scheda censimento con dati mancanti', () => {
  test('should display missing data message and options to add data', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.5_TC3", "Visualizzazione dettaglio scheda censimento con dati mancanti");
    
    try {
      await performValidLogin(page, null);
      
      await navigateToCensusSheetSection(page, reporter);
      
      // Verify census sheet section is open
      await expect(page).toHaveURL(/censustechsheet/, { timeout: 20000 });
      
      await clickDetailActionForPartialData(page, reporter);
      
      await verifyPartialDataMessage(page, reporter);
      
      await verifyErrorMessageVisibility(page, reporter);
      
      await verifyAddDataOptions(page, reporter);
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});