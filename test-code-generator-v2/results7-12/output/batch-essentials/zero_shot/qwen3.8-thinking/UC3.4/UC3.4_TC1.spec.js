import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_accessCensusSheet, step2_clickActions } from './UC3.4_TC1.functions.js';

test('UC3.4_TC1 - Visualizzazione azioni disponibili sulla scheda censimento', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.4_TC1', 'Visualizzazione azioni disponibili sulla scheda censimento');

  await step1_accessCensusSheet(page, reporter);
  await step2_clickActions(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});