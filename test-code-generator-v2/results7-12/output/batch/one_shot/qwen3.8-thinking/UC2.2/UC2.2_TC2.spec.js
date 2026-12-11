import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { setupPrecondition, leaveComuneEmpty, attemptSearchWithoutComune } from './UC2.2_TC2.functions.js';

test('UC2.2_TC2 - Ricerca senza selezionare il comune', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC2.2_TC2', 'Ricerca senza selezionare il comune');

    await setupPrecondition(page, reporter);
    await leaveComuneEmpty(page, reporter);
    await attemptSearchWithoutComune(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
});