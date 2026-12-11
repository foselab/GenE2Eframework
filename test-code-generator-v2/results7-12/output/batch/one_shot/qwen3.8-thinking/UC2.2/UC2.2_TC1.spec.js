import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { setupPrecondition, selectValidParameters, confirmSearch, viewDetails } from './UC2.2_TC1.functions.js';

test('UC2.2_TC1 - Ricerca impianti di illuminazione con parametri validi', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC2.2_TC1', 'Ricerca impianti di illuminazione con parametri validi');

    await setupPrecondition(page, reporter);
    await selectValidParameters(page, reporter);
    await confirmSearch(page, reporter);
    await viewDetails(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
});