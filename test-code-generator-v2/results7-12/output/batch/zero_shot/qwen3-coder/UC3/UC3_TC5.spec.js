import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { testCensusSheetUsability } from './UC3_TC5.functions.js';

test.describe('UC3_TC5 - Test di usabilità della sezione schede censimento', () => {
  test('should test usability of census sheet section', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3_TC5", "Test di usabilità della sezione schede censimento");
    
    try {
      await performValidLogin(page, null);
      
      await testCensusSheetUsability(page, reporter);
      
      // Verify census sheet section is still open
      await expect(page).toHaveURL(/censustechsheet/, { timeout: 20000 });
      
      reporter.onTestEnd(test, { status: "passed" });
    } catch (error) {
      reporter.onTestEnd(test, { status: "failed", error: error.message });
      throw error;
    }
  });
});