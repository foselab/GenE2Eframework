import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { uc6Tc1Steps } from './UC6_TC1.functions.js';

test('UC6_TC1 - Logout utente con successo', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC6_TC1', 'Logout utente con successo');
  await uc6Tc1Steps(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});