import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginPrecondition, accessSaveSection } from '../UC4/UC4_TC1.functions.js';

import { navigateToInvestments, openInvestmentForm, enterBoundaryData, confirmBoundaryInvestment } from './UC4.2_TC5.functions.js';

test("UC4.2_TC5 - Boundary test: aggiunta di un investimento con dati al limite dei campi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4.2_TC5", "Boundary test: aggiunta di un investimento con dati al limite dei campi");

    await loginPrecondition(page, null);
    await accessSaveSection(page, null);
    await navigateToInvestments(page, reporter);
    await openInvestmentForm(page, reporter);
    await enterBoundaryData(page, reporter);
    await confirmBoundaryInvestment(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});