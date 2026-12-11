import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import {
  step1_login,
  step2_selectLogout,
  step3_confirmLogout
} from './UC6_TC1.functions.js';

test.describe('UC6_TC1 - Logout utente con successo', () => {
  test('Logout utente con successo', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC6_TC1', 'Logout utente con successo');

    await step1_login(page, reporter);
    await step2_selectLogout(page, reporter);
    await step3_confirmLogout(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
  });
});