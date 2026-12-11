import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_openDetailAndVerifyHierarchy, step3_selectNodeAndVerifyDetails, step4_navigateBackAndSelectAnotherNode } from './UC3.4.5_TC4.functions.js';

test('UC3.4.5_TC4 - Navigazione nella gerarchia dei POD e Aree Omogenee', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.4.5_TC4', 'Navigazione nella gerarchia dei POD e Aree Omogenee');

  await step1_precondition(page, reporter);
  await step2_openDetailAndVerifyHierarchy(page, reporter);
  await step3_selectNodeAndVerifyDetails(page, reporter);
  await step4_navigateBackAndSelectAnotherNode(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});