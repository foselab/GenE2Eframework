import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { uploadUnsupportedFormatAndVerify } from './UC3.3_TC2.functions.js';

test.describe('UC3.3_TC2: Caricamento scheda censimento con formato non supportato', () => {
  test('Caricamento scheda censimento con formato non supportato', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.3_TC2", "Caricamento scheda censimento con formato non supportato");

    await uploadUnsupportedFormatAndVerify(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});