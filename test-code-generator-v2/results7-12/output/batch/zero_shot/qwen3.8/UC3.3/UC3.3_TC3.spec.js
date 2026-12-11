import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { uploadOversizedFileAndVerify } from './UC3.3_TC3.functions.js';

test.describe('UC3.3_TC3: Caricamento scheda censimento con dimensione file eccessiva', () => {
  test('Caricamento scheda censimento con dimensione file eccessiva', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.3_TC3", "Caricamento scheda censimento con dimensione file eccessiva");

    await uploadOversizedFileAndVerify(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});