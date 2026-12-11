import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import {
  accessPlatformAsRegisteredUser,
  selectDashboardMenu
} from './UC2_TC1.functions.js';

test('UC2_TC1 - Apertura della dashboard con utente autorizzato', async ({ page }, testInfo) => {
  const browserName = testInfo.project.name;
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2_TC1', 'Apertura della dashboard con utente autorizzato');

  await accessPlatformAsRegisteredUser(page, reporter);
  await selectDashboardMenu(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});