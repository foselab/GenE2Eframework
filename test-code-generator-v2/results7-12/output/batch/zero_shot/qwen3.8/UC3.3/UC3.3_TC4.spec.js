import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { uploadWithoutFileAndVerify } from './UC3.3_TC4.functions.js';

test.describe('UC3.3_TC4: Caricamento scheda censimento senza selezionare file', () => {
  test('Caricamento scheda censimento senza selezionare file', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.3_TC4", "Caricamento scheda censimento senza selezionare file");

    await uploadWithoutFileAndVerify(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});