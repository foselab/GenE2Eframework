import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { selectSingleCityAndVerifyError } from './UC2.4_TC2.functions.js';

test.describe('UC2.4_TC2: Selezione di un solo comune per benchmarking', () => {
  test('Selezione di un solo comune per benchmarking', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.4_TC2", "Selezione di un solo comune per benchmarking");

    await selectSingleCityAndVerifyError(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});