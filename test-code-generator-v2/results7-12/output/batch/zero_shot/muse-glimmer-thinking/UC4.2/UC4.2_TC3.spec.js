import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { precondition, step1, step2, step3, step4 } from './UC4.2_TC3.functions.js';

test('UC4.2_TC3 - Aggiunta nuovo investimento e annullamento', async ({ page }) => {
  const browserName = 'chromium';
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC4.2_TC3', 'Aggiunta nuovo investimento e annullamento');
  await precondition(page, reporter);
  await step1(page, reporter);
  await step2(page, reporter);
  await step3(page, reporter);
  await step4(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});