import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { precondition_login, step1_accessSaveSection, step2_verifyElements } from './UC4_TC1.functions.js';

test('UC4_TC1 - Apertura modulo SAVE con successo', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC4_TC1', 'Apertura modulo SAVE con successo');

  await precondition_login(page, reporter);
  await step1_accessSaveSection(page, reporter);
  await step2_verifyElements(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});