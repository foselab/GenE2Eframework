import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { navigateToInvestmentsSectionTC4, clickAddInvestmentButtonTC4, insertInvalidData, tryToConfirmInvestmentAdditionTC4 } from './UC4.2_TC4.functions.js';

test("UC4.2_TC4 - Aggiunta nuovo investimento con dati non validi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4.2_TC4", "Aggiunta nuovo investimento con dati non validi");

    await navigateToInvestmentsSectionTC4(page, reporter);
    await clickAddInvestmentButtonTC4(page, reporter);
    await insertInvalidData(page, reporter);
    await tryToConfirmInvestmentAdditionTC4(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});