import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndAttemptSaveToolAccess, verifyAccessDeniedMessage } from './UC4_TC2.functions.js';

test("UC4_TC2 - Apertura modulo SAVE senza autorizzazione", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4_TC2", "Apertura modulo SAVE senza autorizzazione");

    await loginAndAttemptSaveToolAccess(page, reporter);
    await verifyAccessDeniedMessage(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});