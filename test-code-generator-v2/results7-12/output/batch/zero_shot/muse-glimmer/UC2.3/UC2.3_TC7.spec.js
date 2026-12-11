import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { uc2_3_tc7Steps } from './UC2.3_TC7.functions.js';

test('UC2.3_TC7 - Visualizzazione tabella dati generali con accessibilità per utenti disabili', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2.3_TC7', 'Visualizzazione tabella dati generali con accessibilità per utenti disabili');
  await uc2_3_tc7Steps(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});