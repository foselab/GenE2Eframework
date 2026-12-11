import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_login, step2_simulateSessionExpiry, step3_tryLogout } from './UC6_TC4.functions.js';

test('UC6_TC4 - Boundary test: logout con dati di sessione scaduti', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC6_TC4', 'Boundary test: logout con dati di sessione scaduti');

  await step1_login(page, reporter);
  await step2_simulateSessionExpiry(page, reporter);
  await step3_tryLogout(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});