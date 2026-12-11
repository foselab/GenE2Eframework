import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_selectDelete, step3_confirmDelete } from './UC3.4.2_TC1.functions.js';

test('UC3.4.2_TC1 - Elimina scheda censimento con conferma', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.4.2_TC1', 'Elimina scheda censimento con conferma');

  await step1_precondition(page, reporter);
  await step2_selectDelete(page, reporter);
  await step3_confirmDelete(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});