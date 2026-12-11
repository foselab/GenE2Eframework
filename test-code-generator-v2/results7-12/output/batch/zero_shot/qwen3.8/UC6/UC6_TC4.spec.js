import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { logoutWithExpiredSession } from './UC6_TC4.functions.js';

test.describe('UC6_TC4: Boundary test: logout con dati di sessione scaduti', () => {
  test('Boundary test: logout con dati di sessione scaduti', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC6_TC4", "Boundary test: logout con dati di sessione scaduti");

    await logoutWithExpiredSession(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});