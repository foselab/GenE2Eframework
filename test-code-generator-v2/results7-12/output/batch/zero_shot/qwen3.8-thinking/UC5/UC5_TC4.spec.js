import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_loginAndOpenMenu, step2_repeatedLanguageChange, step3_verifyLanguagePersisted } from './UC5_TC4.functions.js';

test('UC5_TC4 - Cambio lingua ripetuto', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC5_TC4', 'Cambio lingua ripetuto');

  await step1_loginAndOpenMenu(page, reporter);
  await step2_repeatedLanguageChange(page, reporter);
  await step3_verifyLanguagePersisted(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});