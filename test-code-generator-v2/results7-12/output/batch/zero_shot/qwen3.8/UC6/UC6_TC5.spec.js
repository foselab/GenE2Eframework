import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { logoutFromDifferentDevice } from './UC6_TC5.functions.js';

test.describe('UC6_TC5: Edge case: logout da dispositivo diverso', () => {
  test('Edge case: logout da dispositivo diverso', async ({ page, context, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC6_TC5", "Edge case: logout da dispositivo diverso");

    await logoutFromDifferentDevice(page, context, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});