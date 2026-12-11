import { test, expect } from '@playwright/test';

import { tryAccessSaveModuleWithoutAuthorization, verifyErrorMessage } from './UC4_TC2.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC4_TC2: Apertura modulo SAVE senza autorizzazione', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC4_TC2', 'Apertura modulo SAVE senza autorizzazione');
  await tryAccessSaveModuleWithoutAuthorization(page, reporter);
  await verifyErrorMessage(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});