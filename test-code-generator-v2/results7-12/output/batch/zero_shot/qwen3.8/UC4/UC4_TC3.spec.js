import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { enterInvalidData, verifyInputErrors } from './UC4_TC3.functions.js';

test.describe('UC4_TC3: Navigazione nel modulo SAVE con input non validi', () => {
  test('Navigazione nel modulo SAVE con input non validi', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4_TC3", "Navigazione nel modulo SAVE con input non validi");

    await performValidLogin(page, null);
    await enterInvalidData(page, reporter);
    await verifyInputErrors(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});