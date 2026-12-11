import { test, expect } from '@playwright/test';

import { loginWithValidCredentials, verifyLoginSuccess } from '../UC1/UC1_TC1.functions.js';

import { openMultipleTabs, logoutFromOneTab, verifyOtherTabsLoggedOut } from './UC6_TC3.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC6_TC3: Logout con più sessioni aperte', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC6_TC3', 'Logout con più sessioni aperte');
  await loginWithValidCredentials(page, reporter);
  await verifyLoginSuccess(page, reporter);
  const newPage = await page.context().newPage();
  await openMultipleTabs(newPage, reporter);
  await logoutFromOneTab(page, reporter);
  await verifyOtherTabsLoggedOut(newPage, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});