import { test, expect } from '@playwright/test';

import { tryLogoutWithoutAuthentication, verifyLoginRequired } from './UC6_TC2.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC6_TC2: Tentativo di logout senza essere autenticato', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC6_TC2', 'Tentativo di logout senza essere autenticato');
  await tryLogoutWithoutAuthentication(page, reporter);
  await verifyLoginRequired(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});