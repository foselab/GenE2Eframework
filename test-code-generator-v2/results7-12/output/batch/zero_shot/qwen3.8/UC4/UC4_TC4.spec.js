import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

import { performCommonOperations, evaluateUsability } from './UC4_TC4.functions.js';

test.describe('UC4_TC4: Test di usabilità del modulo SAVE', () => {
  test('Test di usabilità del modulo SAVE', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4_TC4", "Test di usabilità del modulo SAVE");

    await performValidLogin(page, null);
    await performCommonOperations(page, reporter);
    await evaluateUsability(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});