import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import {
  accessCensusSearchSection,
  insertValidSearchParameters,
  executeSearchAndVerifyResults
} from './UC3.2_TC1.functions.js';

test.describe('UC3.2_TC1: Ricerca con parametri validi', () => {
  test('Ricerca con parametri validi', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2_TC1", "Ricerca con parametri validi");

    await accessCensusSearchSection(page, reporter);
    await insertValidSearchParameters(page, reporter);
    await executeSearchAndVerifyResults(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});
