import { test, expect } from '@playwright/test';

import { selectLanguageRepeatedly, verifyLanguageSelectedRepeatedly } from './UC5_TC4.functions.js';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC5_TC4: Cambio lingua ripetuto', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC5_TC4', 'Cambio lingua ripetuto');
  await loginWithValidCredentials(page, null);
  const navbarPage = new NavbarPage(page);
  await navbarPage.waitForUserMenu();
  await navbarPage.clickUserIcon();
  await selectLanguageRepeatedly(page, reporter);
  await verifyLanguageSelectedRepeatedly(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});