import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import {
  step1_precondition,
  step2_enterValidName,
  step3_confirmSearchAndVerifyResults,
  step4_viewSheetDetails
} from './UC3.2.1_TC1.functions.js';

test.describe('UC3.2.1_TC1 - Ricerca scheda censimento per nome con risultati validi', () => {
  test('Ricerca scheda censimento per nome con risultati validi', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC3.2.1_TC1', 'Ricerca scheda censimento per nome con risultati validi');

    await step1_precondition(page, reporter);
    await step2_enterValidName(page, reporter);
    await step3_confirmSearchAndVerifyResults(page, reporter);
    await step4_viewSheetDetails(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
  });
});