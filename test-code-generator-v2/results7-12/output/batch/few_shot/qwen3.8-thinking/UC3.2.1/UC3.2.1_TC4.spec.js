import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { executePrecondition, enterSpecialCharsName, confirmSearchSpecialChars, verifyAccuracy } from './UC3.2.1_TC4.functions.js';

test("UC3.2.1_TC4 - Ricerca scheda censimento con caratteri speciali nel nome", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2.1_TC4", "Ricerca scheda censimento con caratteri speciali nel nome");

    await executePrecondition(page, reporter);
    await enterSpecialCharsName(page, reporter);
    await confirmSearchSpecialChars(page, reporter);
    await verifyAccuracy(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});