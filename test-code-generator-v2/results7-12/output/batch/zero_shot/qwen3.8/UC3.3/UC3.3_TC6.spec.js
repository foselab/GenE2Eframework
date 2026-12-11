import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { uploadSpecialCharFileNameAndVerify } from './UC3.3_TC6.functions.js';

test.describe('UC3.3_TC6: Caricamento scheda censimento con caratteri speciali nel nome del file', () => {
  test('Caricamento scheda censimento con caratteri speciali nel nome del file', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.3_TC6", "Caricamento scheda censimento con caratteri speciali nel nome del file");

    await uploadSpecialCharFileNameAndVerify(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});