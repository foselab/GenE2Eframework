import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import {
  precondition_notAuthenticated,
  step1_enterCredentials,
  step2_clickLogin,
  step3_verifySuccess
} from './UC1_TC1.functions.js';

test.describe('UC1_TC1 - Login con credenziali valide', () => {
  test('Login con credenziali valide', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC1_TC1', 'Login con credenziali valide');

    await precondition_notAuthenticated(page, reporter);
    await step1_enterCredentials(page, reporter);
    await step2_clickLogin(page, reporter);
    await step3_verifySuccess(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
  });
});