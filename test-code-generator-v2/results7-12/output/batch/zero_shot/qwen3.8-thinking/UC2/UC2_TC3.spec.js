import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_loginAndAccessDashboard, step2_verifyRoleSpecificFunctions } from './UC2_TC3.functions.js';

test('UC2_TC3 - Apertura della dashboard con diverse autorizzazioni', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC2_TC3', 'Apertura della dashboard con diverse autorizzazioni');

  await step1_loginAndAccessDashboard(page, reporter);
  await step2_verifyRoleSpecificFunctions(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});