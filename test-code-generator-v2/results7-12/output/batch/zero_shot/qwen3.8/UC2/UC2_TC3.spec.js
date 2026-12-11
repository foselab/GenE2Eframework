import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openDashboardWithDifferentPermissions } from './UC2_TC3.functions.js';

test.describe('UC2_TC3: Apertura della dashboard con diverse autorizzazioni', () => {
  test('Apertura della dashboard con diverse autorizzazioni', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2_TC3", "Apertura della dashboard con diverse autorizzazioni");

    await openDashboardWithDifferentPermissions(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});