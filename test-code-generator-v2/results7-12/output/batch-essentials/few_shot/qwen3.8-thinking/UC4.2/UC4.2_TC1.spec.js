import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginPrecondition, accessSaveSection } from '../UC4/UC4_TC1.functions.js';

import { navigateToInvestments, openInvestmentForm, fillValidInvestmentForm, confirmInvestmentAddition } from './UC4.2_TC1.functions.js';

test("UC4.2_TC1 - Aggiunta nuovo investimento con dati validi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4.2_TC1", "Aggiunta nuovo investimento con dati validi");

    await loginPrecondition(page, null);
    await accessSaveSection(page, null);
    await navigateToInvestments(page, reporter);
    await openInvestmentForm(page, reporter);
    await fillValidInvestmentForm(page, reporter);
    await confirmInvestmentAddition(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});