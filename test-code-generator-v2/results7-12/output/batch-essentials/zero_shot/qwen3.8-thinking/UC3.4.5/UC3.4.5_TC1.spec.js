import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_selectDetail, step3_verifyGeneralDataAndHierarchy, step4_navigateHierarchy } from './UC3.4.5_TC1.functions.js';

test('UC3.4.5_TC1 - Visualizzazione dettaglio scheda censimento con dati validi', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.4.5_TC1', 'Visualizzazione dettaglio scheda censimento con dati validi');

  await step1_precondition(page, reporter);
  await step2_selectDetail(page, reporter);
  await step3_verifyGeneralDataAndHierarchy(page, reporter);
  await step4_navigateHierarchy(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});