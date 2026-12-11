import { test, expect } from '@playwright/test';

import { loginWithValidCredentials, verifyLoginSuccess } from '../UC1/UC1_TC1.functions.js';

import { waitSessionTimeout, tryLogoutAfterSessionTimeout, verifyLoginRequiredAfterSessionTimeout } from './UC6_TC4.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC6_TC4: Boundary test: logout con dati di sessione scaduti', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC6_TC4', 'Boundary test: logout con dati di sessione scaduti');
  await loginWithValidCredentials(page, reporter);
  await verifyLoginSuccess(page, reporter);
  await waitSessionTimeout(page, reporter);
  await tryLogoutAfterSessionTimeout(page, reporter);
  await verifyLoginRequiredAfterSessionTimeout(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});