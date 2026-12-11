import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_loginAndOpenMenu, step2_selectItalian, step3_verifyItalian } from './UC5_TC1.functions.js';

test('UC5_TC1 - Selezione lingua italiana', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC5_TC1', 'Selezione lingua italiana');

  await step1_loginAndOpenMenu(page, reporter);
  await step2_selectItalian(page, reporter);
  await step3_verifyItalian(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});