import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { uploadLongFileNameAndVerify } from './UC3.3_TC5.functions.js';

test.describe('UC3.3_TC5: Caricamento scheda censimento con nome file troppo lungo', () => {
  test('Caricamento scheda censimento con nome file troppo lungo', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.3_TC5", "Caricamento scheda censimento con nome file troppo lungo");

    await uploadLongFileNameAndVerify(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});