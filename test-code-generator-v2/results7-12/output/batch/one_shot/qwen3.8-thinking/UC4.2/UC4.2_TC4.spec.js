import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { login, openSaveModule } from '../UC4/UC4_TC1.functions.js';

import { navigateToInvestments, openInvestmentForm, fillInvalidData, attemptConfirmWithInvalidData } from './UC4.2_TC4.functions.js';

test('UC4.2_TC4 - Aggiunta nuovo investimento con dati non validi', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC4.2_TC4', 'Aggiunta nuovo investimento con dati non validi');

    await login(page, null);
    await openSaveModule(page, null);

    await navigateToInvestments(page, reporter);
    await openInvestmentForm(page, reporter);
    await fillInvalidData(page, reporter);
    await attemptConfirmWithInvalidData(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
});