import { test, expect } from '@playwright/test';

import { loginWithValidCredentials, verifyLoginSuccess } from '../UC1/UC1_TC1.functions.js';

import { openSaveModule, verifySaveModuleInterface } from './UC4_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC4_TC1: Apertura modulo SAVE con successo', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase("UC4_TC1", "Apertura modulo SAVE con successo");

  await loginWithValidCredentials(page, reporter);
  await verifyLoginSuccess(page, reporter);
  await openSaveModule(page, reporter);
  await verifySaveModuleInterface(page, reporter);

  reporter.onTestEnd(test, { status: "passed" });
});