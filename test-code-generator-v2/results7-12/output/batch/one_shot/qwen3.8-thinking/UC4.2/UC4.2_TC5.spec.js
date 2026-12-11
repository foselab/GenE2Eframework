import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { login, openSaveModule } from '../UC4/UC4_TC1.functions.js';

import { navigateToInvestments, openInvestmentForm, fillBoundaryData, confirmBoundaryInvestment } from './UC4.2_TC5.functions.js';

test('UC4.2_TC5 - Boundary test: aggiunta di un investimento con dati al limite dei campi', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC4.2_TC5', 'Boundary test: aggiunta di un investimento con dati al limite dei campi');

    await login(page, null);
    await openSaveModule(page, null);

    await navigateToInvestments(page, reporter);
    await openInvestmentForm(page, reporter);
    await fillBoundaryData(page, reporter);
    await confirmBoundaryInvestment(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
});