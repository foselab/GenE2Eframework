import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_accessCensusSheet, step2_verifyElements } from './UC3_TC4.functions.js';

test('UC3_TC4 - Verifica della presenza di tutti gli elementi nella sezione schede censimento', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3_TC4', 'Verifica della presenza di tutti gli elementi nella sezione schede censimento');

  await step1_accessCensusSheet(page, reporter);
  await step2_verifyElements(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});