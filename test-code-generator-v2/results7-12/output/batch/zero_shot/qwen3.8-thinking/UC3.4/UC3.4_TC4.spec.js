import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_accessCensusSheet, step2_selectMultipleActions } from './UC3.4_TC4.functions.js';

test('UC3.4_TC4 - Selezione multipla di azioni sulla stessa scheda censimento', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.4_TC4', 'Selezione multipla di azioni sulla stessa scheda censimento');

  await step1_accessCensusSheet(page, reporter);
  await step2_selectMultipleActions(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});