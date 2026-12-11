import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { login, openSaveModule } from '../UC4/UC4_TC1.functions.js';

import { navigateToInvestments, openInvestmentForm, fillInvestmentForm, confirmInvestment } from './UC4.2_TC1.functions.js';

test('UC4.2_TC1 - Aggiunta nuovo investimento con dati validi', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC4.2_TC1', 'Aggiunta nuovo investimento con dati validi');

    await login(page, null);
    await openSaveModule(page, null);

    await navigateToInvestments(page, reporter);
    await openInvestmentForm(page, reporter);
    await fillInvestmentForm(page, reporter);
    await confirmInvestment(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
});