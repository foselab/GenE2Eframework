import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginToPlatform, navigateWithSpecialChars, verifySectionOpens } from './UC3_TC3.functions.js';

test('UC3_TC3 - Selezione della sezione tramite menù laterale con caratteri speciali nel percorso', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC3_TC3', 'Selezione della sezione tramite menù laterale con caratteri speciali nel percorso');

    await loginToPlatform(page, reporter);
    await navigateWithSpecialChars(page, reporter);
    await verifySectionOpens(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
});