import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import {
  step1_accessCensusSheetSearch,
  step2_enterValidSearchParameters,
  step3_executeSearchAndVerifyResults
} from './UC3.2_TC1.functions.js';

test.describe('UC3.2_TC1 - Ricerca con parametri validi', () => {
  test('Ricerca con parametri validi', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC3.2_TC1', 'Ricerca con parametri validi');

    await step1_accessCensusSheetSearch(page, reporter);
    await step2_enterValidSearchParameters(page, reporter);
    await step3_executeSearchAndVerifyResults(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
  });
});