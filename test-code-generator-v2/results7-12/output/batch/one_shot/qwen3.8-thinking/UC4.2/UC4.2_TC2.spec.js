import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { login, openSaveModule } from '../UC4/UC4_TC1.functions.js';

import { navigateToInvestments, openInvestmentForm, leaveFieldsEmpty, attemptConfirmWithMissingData } from './UC4.2_TC2.functions.js';

test('UC4.2_TC2 - Aggiunta nuovo investimento con dati mancanti', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC4.2_TC2', 'Aggiunta nuovo investimento con dati mancanti');

    await login(page, null);
    await openSaveModule(page, null);

    await navigateToInvestments(page, reporter);
    await openInvestmentForm(page, reporter);
    await leaveFieldsEmpty(page, reporter);
    await attemptConfirmWithMissingData(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
});