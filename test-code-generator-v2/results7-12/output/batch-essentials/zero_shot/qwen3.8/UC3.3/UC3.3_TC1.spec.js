import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { uploadValidSheetAndVerify } from './UC3.3_TC1.functions.js';

test.describe('UC3.3_TC1: Caricamento scheda censimento con dati validi e formato supportato', () => {
  test('Caricamento scheda censimento con dati validi e formato supportato', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.3_TC1", "Caricamento scheda censimento con dati validi e formato supportato");

    await uploadValidSheetAndVerify(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});