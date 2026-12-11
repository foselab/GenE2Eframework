import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC3, accessCensusSectionLimited, attemptActionWithoutPermission } from './UC3.4_TC3.functions.js';

test("UC3.4_TC3 - Esecuzione di un’azione su scheda censimento senza permessi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4_TC3", "Esecuzione di un’azione su scheda censimento senza permessi");
    await preconditionUC3(page, reporter);
    await accessCensusSectionLimited(page, reporter);
    await attemptActionWithoutPermission(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});