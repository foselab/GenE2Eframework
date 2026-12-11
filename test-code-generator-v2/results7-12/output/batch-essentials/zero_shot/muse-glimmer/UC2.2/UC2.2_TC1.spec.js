import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { uc2_2_tc1Steps } from './UC2.2_TC1.functions.js';

test('UC2.2_TC1 - Ricerca impianti di illuminazione con parametri validi', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2.2_TC1', 'Ricerca impianti di illuminazione con parametri validi');
  await uc2_2_tc1Steps(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});