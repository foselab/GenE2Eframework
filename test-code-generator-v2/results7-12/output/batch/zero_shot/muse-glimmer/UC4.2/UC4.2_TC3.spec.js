import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { runTest } from './UC4.2_TC3.functions.js';

test('UC4.2_TC3 - Aggiunta nuovo investimento e annullamento', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC4.2_TC3', 'Aggiunta nuovo investimento e annullamento');
  await runTest(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});