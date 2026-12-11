import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC2, selectTwoCities, trySelectInvalidKPI, confirmAndVerifyError } from './UC2.4_TC3.functions.js';

test('UC2.4_TC3 - Selezione di KPI non valido per benchmarking', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC2.4_TC3', 'Selezione di KPI non valido per benchmarking');

    await preconditionUC2(page, reporter);
    await selectTwoCities(page, reporter);
    await trySelectInvalidKPI(page, reporter);
    await confirmAndVerifyError(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
});