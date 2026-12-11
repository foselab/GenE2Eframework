import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { setupPrecondition, selectMaxParameters, confirmMaxParamSearch } from './UC2.2_TC5.functions.js';

test('UC2.2_TC5 - Boundary test: ricerca con il massimo numero di parametri', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC2.2_TC5', 'Boundary test: ricerca con il massimo numero di parametri');

    await setupPrecondition(page, reporter);
    await selectMaxParameters(page, reporter);
    await confirmMaxParamSearch(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
});