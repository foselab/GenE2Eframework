import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { searchWithoutComune } from './UC2.2_TC2.functions.js';

test.describe('UC2.2_TC2: Ricerca senza selezionare il comune', () => {
  test('Ricerca senza selezionare il comune', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.2_TC2", "Ricerca senza selezionare il comune");

    await searchWithoutComune(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});