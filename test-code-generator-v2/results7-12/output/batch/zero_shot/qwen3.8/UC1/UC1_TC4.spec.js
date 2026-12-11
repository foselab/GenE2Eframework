import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { performEmptyUsernameLogin } from './UC1_TC4.functions.js';

test.describe('UC1_TC4: Tentativo di login con campo username vuoto', () => {
  test('Tentativo di login con campo username vuoto', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC1_TC4", "Tentativo di login con campo username vuoto");

    await performEmptyUsernameLogin(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});