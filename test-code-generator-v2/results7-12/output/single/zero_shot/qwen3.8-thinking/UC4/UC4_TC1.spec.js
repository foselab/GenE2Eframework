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
} from './UC4_TC1.functions.js';

test.describe('UC4_TC1 - Apertura modulo SAVE con successo', () => {
  test('Apertura modulo SAVE con successo', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC4_TC1', 'Apertura modulo SAVE con successo');

    await precondition_notAuthenticated(page, null);
    await step1_enterCredentials(page, null);
    await step2_clickLogin(page, null);
    await step3_verifySuccess(page, null);

    await step1_navigateToSave(page, reporter);
    await step2_verifyElements(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
  });
});