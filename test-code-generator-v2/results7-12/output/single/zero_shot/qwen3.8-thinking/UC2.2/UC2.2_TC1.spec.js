import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import {
  precondition_loggedInAndOnDashboard,
  step1_selectValidParameters,
  step2_confirmSearch,
  step3_viewDetails
} from './UC2.2_TC1.functions.js';

test.describe('UC2.2_TC1 - Ricerca impianti di illuminazione con parametri validi', () => {
  test('Ricerca impianti di illuminazione con parametri validi', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC2.2_TC1', 'Ricerca impianti di illuminazione con parametri validi');

    await precondition_loggedInAndOnDashboard(page, reporter);
    await step1_selectValidParameters(page, reporter);
    await step2_confirmSearch(page, reporter);
    await step3_viewDetails(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
  });
});