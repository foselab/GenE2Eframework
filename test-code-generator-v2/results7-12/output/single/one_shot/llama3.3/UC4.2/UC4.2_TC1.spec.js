import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndOpenSaveToolPage, navigateToInvestmentsSection, clickAddInvestmentButton, fillInvestmentForm, confirmInvestmentAddition } from './UC4.2_TC1.functions.js';

test("UC4.2_TC1 - Aggiunta nuovo investimento con dati validi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4.2_TC1", "Aggiunta nuovo investimento con dati validi");

    await loginAndOpenSaveToolPage(page, reporter);
    await navigateToInvestmentsSection(page, reporter);
    await clickAddInvestmentButton(page, reporter);
    await fillInvestmentForm(page, reporter);
    await confirmInvestmentAddition(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});