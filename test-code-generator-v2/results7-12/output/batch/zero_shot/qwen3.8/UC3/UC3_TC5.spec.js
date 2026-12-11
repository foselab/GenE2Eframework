import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { testCensusSheetUsability } from './UC3_TC5.functions.js';

test.describe('UC3_TC5: Test di usabilità della sezione schede censimento', () => {
  test('Test di usabilità della sezione schede censimento', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3_TC5", "Test di usabilità della sezione schede censimento");

    await testCensusSheetUsability(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});