import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { navigateToInvestmentsSection, clickAddInvestment, fillInvalidData, attemptToAddInvestment } from './UC4.2_TC4.functions.js';

test("UC4.2_TC4 - Aggiunta nuovo investimento con dati non validi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4.2_TC4", "Aggiunta nuovo investimento con dati non validi");

    await navigateToInvestmentsSection(page, reporter);
    await clickAddInvestment(page, reporter);
    await fillInvalidData(page, reporter);
    await attemptToAddInvestment(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});