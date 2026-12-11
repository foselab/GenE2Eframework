import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { uc2_3_tc6Steps } from './UC2.3_TC6.functions.js';

test('UC2.3_TC6 - Visualizzazione tabella dati generali con selezione rapida di comuni', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2.3_TC6', 'Visualizzazione tabella dati generali con selezione rapida di comuni');
  await uc2_3_tc6Steps(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});