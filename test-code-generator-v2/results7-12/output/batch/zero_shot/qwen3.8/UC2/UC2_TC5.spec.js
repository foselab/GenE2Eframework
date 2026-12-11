import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openDashboardOnMobileDevice } from './UC2_TC5.functions.js';

test.describe('UC2_TC5: Apertura della dashboard su dispositivi mobili', () => {
  test('Apertura della dashboard su dispositivi mobili', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2_TC5", "Apertura della dashboard su dispositivi mobili");

    await openDashboardOnMobileDevice(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});