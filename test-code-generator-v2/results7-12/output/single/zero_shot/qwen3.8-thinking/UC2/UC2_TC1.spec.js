import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import {
  precondition_loggedIn,
  step1_verifyHomePage,
  step2_selectDashboard
} from './UC2_TC1.functions.js';

test.describe('UC2_TC1 - Apertura della dashboard con utente autorizzato', () => {
  test('Apertura della dashboard con utente autorizzato', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC2_TC1', 'Apertura della dashboard con utente autorizzato');

    await precondition_loggedIn(page, reporter);
    await step1_verifyHomePage(page, reporter);
    await step2_selectDashboard(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
  });
});