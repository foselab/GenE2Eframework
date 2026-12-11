import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_openDetailAndVerifyHierarchy, step3_navigateToInvalidNode, step4_verifyNoDataForNonExistentNode } from './UC3.4.5_TC5.functions.js';

test('UC3.4.5_TC5 - Boundary test: selezione di un nodo gerarchico non esistente', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.4.5_TC5', 'Boundary test: selezione di un nodo gerarchico non esistente');

  await step1_precondition(page, reporter);
  await step2_openDetailAndVerifyHierarchy(page, reporter);
  await step3_navigateToInvalidNode(page, reporter);
  await step4_verifyNoDataForNonExistentNode(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});