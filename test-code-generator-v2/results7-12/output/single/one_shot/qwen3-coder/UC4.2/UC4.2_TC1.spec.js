import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { navigateToInvestmentsSection, clickAddInvestment, fillInvestmentForm, confirmInvestmentAddition } from './UC4.2_TC1.functions.js';

import { performValidLogin } from '../UC1/UC1_TC1.functions.js';

test("UC4.2_TC1 - Aggiunta nuovo investimento con dati validi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4.2_TC1", "Aggiunta nuovo investimento con dati validi");

    await performValidLogin(page, null);
    await navigateToInvestmentsSection(page, reporter);
    await clickAddInvestment(page, reporter);
    await fillInvestmentForm(page, reporter);
    await confirmInvestmentAddition(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});