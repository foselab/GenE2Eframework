import { test, expect } from '@playwright/test';

import { loginWithValidCredentials, verifyLoginSuccess } from '../UC1/UC1_TC1.functions.js';

import { openSaveModule, verifySaveModuleInterface } from '../UC4/UC4_TC1.functions.js';

import { navigateToInvestmentsSection, clickAddInvestmentButton, fillInvestmentForm, confirmInvestmentAddition } from './UC4.2_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC4.2_TC1: Aggiunta nuovo investimento con dati validi', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase("UC4.2_TC1", "Aggiunta nuovo investimento con dati validi");

  await loginWithValidCredentials(page, reporter);
  await verifyLoginSuccess(page, reporter);
  await openSaveModule(page, reporter);
  await verifySaveModuleInterface(page, reporter);
  await navigateToInvestmentsSection(page, reporter);
  await clickAddInvestmentButton(page, reporter);
  await fillInvestmentForm(page, reporter);
  await confirmInvestmentAddition(page, reporter);

  reporter.onTestEnd(test, { status: "passed" });
});