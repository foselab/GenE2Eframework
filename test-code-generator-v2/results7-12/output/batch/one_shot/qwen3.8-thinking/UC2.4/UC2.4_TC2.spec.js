import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC2, selectSingleCity, trySelectKPI, confirmAndVerifyError } from './UC2.4_TC2.functions.js';

test('UC2.4_TC2 - Selezione di un solo comune per benchmarking', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC2.4_TC2', 'Selezione di un solo comune per benchmarking');

    await preconditionUC2(page, reporter);
    await selectSingleCity(page, reporter);
    await trySelectKPI(page, reporter);
    await confirmAndVerifyError(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
});