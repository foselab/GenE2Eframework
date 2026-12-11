import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { verifyCensusSheetElements } from './UC3_TC4.functions.js';

test.describe('UC3_TC4: Verifica della presenza di tutti gli elementi nella sezione schede censimento', () => {
  test('Verifica della presenza di tutti gli elementi nella sezione schede censimento', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3_TC4", "Verifica della presenza di tutti gli elementi nella sezione schede censimento");

    await verifyCensusSheetElements(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});