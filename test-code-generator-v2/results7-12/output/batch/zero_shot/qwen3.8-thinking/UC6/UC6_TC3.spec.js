import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_login, step2_openMultipleTabs, step3_logoutFromOneTab, step4_verifyOtherTabs } from './UC6_TC3.functions.js';

test('UC6_TC3 - Logout con più sessioni aperte', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC6_TC3', 'Logout con più sessioni aperte');

  await step1_login(page, reporter);
  await step2_openMultipleTabs(page, reporter);
  await step3_logoutFromOneTab(page, reporter);
  await step4_verifyOtherTabs(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});