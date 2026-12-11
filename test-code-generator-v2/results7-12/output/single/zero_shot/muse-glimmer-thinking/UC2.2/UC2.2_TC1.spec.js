import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import {
  accessPlatformAsRegisteredUser,
  selectDashboardMenu
} from '../UC2/UC2_TC1.functions.js';
import {
  selectComuneAndValidParameters,
  confirmSearch,
  viewIlluminationDetails
} from './UC2.2_TC1.functions.js';

test('UC2.2_TC1 - Ricerca impianti di illuminazione con parametri validi', async ({ page }, testInfo) => {
  const browserName = testInfo.project.name;
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2.2_TC1', 'Ricerca impianti di illuminazione con parametri validi');

  await accessPlatformAsRegisteredUser(page, null);
  await selectDashboardMenu(page, null);

  await selectComuneAndValidParameters(page, reporter);
  await confirmSearch(page, reporter);
  await viewIlluminationDetails(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});