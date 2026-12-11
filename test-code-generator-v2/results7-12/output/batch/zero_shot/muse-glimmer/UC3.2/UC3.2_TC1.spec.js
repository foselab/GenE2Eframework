import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { runUC3_2_TC1 } from './UC3.2_TC1.functions.js';

test('UC3.2_TC1 - Ricerca con parametri validi', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.2_TC1', 'Ricerca con parametri validi');
  await runUC3_2_TC1(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});