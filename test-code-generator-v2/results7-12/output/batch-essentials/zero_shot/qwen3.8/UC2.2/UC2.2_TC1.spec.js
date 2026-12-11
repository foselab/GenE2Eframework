import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { searchIlluminationWithValidParams } from './UC2.2_TC1.functions.js';

test.describe('UC2.2_TC1: Ricerca impianti di illuminazione con parametri validi', () => {
  test('Ricerca impianti di illuminazione con parametri validi', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.2_TC1", "Ricerca impianti di illuminazione con parametri validi");

    await searchIlluminationWithValidParams(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});