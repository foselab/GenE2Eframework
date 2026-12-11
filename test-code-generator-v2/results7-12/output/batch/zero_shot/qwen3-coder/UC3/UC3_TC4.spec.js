import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { verifyCensusSheetSectionElements } from './UC3_TC4.functions.js';

test.describe('UC3_TC4 - Verifica della presenza di tutti gli elementi nella sezione schede censimento', () => {
  test('should verify all elements are present and functional', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3_TC4", "Verifica della presenza di tutti gli elementi nella sezione schede censimento");
    
    try {
      await performValidLogin(page, null);
      
      await verifyCensusSheetSectionElements(page, reporter);
      
      // Verify census sheet section is open
      await expect(page).toHaveURL(/censustechsheet/, { timeout: 20000 });
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});