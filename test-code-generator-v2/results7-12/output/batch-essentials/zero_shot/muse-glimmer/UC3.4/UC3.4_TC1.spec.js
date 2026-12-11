import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { runTest } from './UC3.4_TC1.functions.js';

test('UC3.4_TC1 - Visualizzazione azioni disponibili sulla scheda censimento', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.4_TC1', 'Visualizzazione azioni disponibili sulla scheda censimento');
  await runTest(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});