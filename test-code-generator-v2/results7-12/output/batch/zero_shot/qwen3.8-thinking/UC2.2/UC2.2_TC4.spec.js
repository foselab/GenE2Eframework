import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_selectMultipleComuni, step3_confirmSearch } from './UC2.2_TC4.functions.js';

test('UC2.2_TC4 - Ricerca con selezione multipla di comuni', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC2.2_TC4', 'Ricerca con selezione multipla di comuni');

  await step1_precondition(page, reporter);
  await step2_selectMultipleComuni(page, reporter);
  await step3_confirmSearch(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});