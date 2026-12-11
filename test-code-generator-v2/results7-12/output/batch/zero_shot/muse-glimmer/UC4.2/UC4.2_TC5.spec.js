import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { runTest } from './UC4.2_TC5.functions.js';

test('UC4.2_TC5 - Boundary test: aggiunta di un investimento con dati al limite dei campi', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC4.2_TC5', 'Boundary test: aggiunta di un investimento con dati al limite dei campi');
  await runTest(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});