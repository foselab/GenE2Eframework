import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { accessSystemAsRegisteredUser, clickUserNameAndSelectLogout, confirmLogoutIntention } from './UC6_TC1.functions.js';

test('UC6_TC1 - Logout utente con successo', async ({ page }, testInfo) => {
  const browserName = testInfo.project.name;
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC6_TC1', 'Logout utente con successo');

  await accessSystemAsRegisteredUser(page, reporter);
  await clickUserNameAndSelectLogout(page, reporter);
  await confirmLogoutIntention(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});