import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { accessPlatformAsRegisteredUser, selectDashboardMenu } from '../UC2/UC2_TC1.functions.js';

import { verifyGeneralDataTableVisible, verifyPaginationAndElementsPerPage } from './UC2.3_TC1.functions.js';

test('UC2.3_TC1 - Visualizzazione tabella dati generali con impostazioni predefinite', async ({ page }, testInfo) => {
  const browserName = testInfo.project.name;
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2.3_TC1', 'Visualizzazione tabella dati generali con impostazioni predefinite');

  await accessPlatformAsRegisteredUser(page, reporter);
  await selectDashboardMenu(page, reporter);
  await verifyGeneralDataTableVisible(page, reporter);
  await verifyPaginationAndElementsPerPage(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});