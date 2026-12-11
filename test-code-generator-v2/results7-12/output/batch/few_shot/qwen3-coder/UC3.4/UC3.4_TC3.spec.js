import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { navigateToCensusSheet, attemptActionWithoutPermissions } from './UC3.4_TC3.functions.js';

test("UC3.4_TC3 - Esecuzione di un’azione su scheda censimento senza permessi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4_TC3", "Esecuzione di un’azione su scheda censimento senza permessi");

    await navigateToCensusSheet(page, reporter);
    await attemptActionWithoutPermissions(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});