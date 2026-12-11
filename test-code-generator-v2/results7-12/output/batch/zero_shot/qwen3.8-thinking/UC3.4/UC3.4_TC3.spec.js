import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_accessCensusSheet, step2_tryRestrictedAction } from './UC3.4_TC3.functions.js';

test('UC3.4_TC3 - Esecuzione di un\'azione su scheda censimento senza permessi', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.4_TC3', 'Esecuzione di un\'azione su scheda censimento senza permessi');

  await step1_accessCensusSheet(page, reporter);
  await step2_tryRestrictedAction(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});