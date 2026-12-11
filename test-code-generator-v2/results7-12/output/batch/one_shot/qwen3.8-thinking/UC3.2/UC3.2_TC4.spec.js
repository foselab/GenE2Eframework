import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndNavigateToSearch, enterManyValidParameters, executeSearchAndVerifyResults } from './UC3.2_TC4.functions.js';

test('UC3.2_TC4 - Ricerca con molti parametri', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC3.2_TC4', 'Ricerca con molti parametri');

    await loginAndNavigateToSearch(page, reporter);
    await enterManyValidParameters(page, reporter);
    await executeSearchAndVerifyResults(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
});