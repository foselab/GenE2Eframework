import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginPrecondition, accessSaveSection } from '../UC4/UC4_TC1.functions.js';

import { navigateToInvestments, openInvestmentForm, fillPartiallyAndCancel, confirmCancellation } from './UC4.2_TC3.functions.js';

test("UC4.2_TC3 - Aggiunta nuovo investimento e annullamento", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC4.2_TC3", "Aggiunta nuovo investimento e annullamento");

    await loginPrecondition(page, null);
    await accessSaveSection(page, null);
    await navigateToInvestments(page, reporter);
    await openInvestmentForm(page, reporter);
    await fillPartiallyAndCancel(page, reporter);
    await confirmCancellation(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});