import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { uc2_3_tc3Steps } from './UC2.3_TC3.functions.js';

test('UC2.3_TC3 - Visualizzazione tabella dati generali con selezione di comune non disponibile', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2.3_TC3', 'Visualizzazione tabella dati generali con selezione di comune non disponibile');
  await uc2_3_tc3Steps(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});