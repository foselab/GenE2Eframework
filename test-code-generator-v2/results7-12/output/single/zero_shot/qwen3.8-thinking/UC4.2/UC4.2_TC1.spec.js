import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import {
  precondition_notAuthenticated,
  step1_enterCredentials,
  step2_clickLogin,
  step3_verifySuccess
} from '../UC1/UC1_TC1.functions.js';

import {
  step1_navigateToSave,
  step2_verifyElements
} from '../UC4/UC4_TC1.functions.js';

import {
  step1_navigateToInvestments,
  step2_clickAddInvestment,
  step3_fillInvestmentForm,
  step4_confirmInvestment
} from './UC4.2_TC1.functions.js';

test.describe('UC4.2_TC1 - Aggiunta nuovo investimento con dati validi', () => {
  test('Aggiunta nuovo investimento con dati validi', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC4.2_TC1', 'Aggiunta nuovo investimento con dati validi');

    await precondition_notAuthenticated(page, null);
    await step1_enterCredentials(page, null);
    await step2_clickLogin(page, null);
    await step3_verifySuccess(page, null);

    await step1_navigateToSave(page, null);
    await step2_verifyElements(page, null);

    await step1_navigateToInvestments(page, reporter);
    await step2_clickAddInvestment(page, reporter);
    await step3_fillInvestmentForm(page, reporter);
    await step4_confirmInvestment(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
  });
});