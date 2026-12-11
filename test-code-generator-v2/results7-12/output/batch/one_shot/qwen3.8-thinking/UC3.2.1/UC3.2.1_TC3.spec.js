import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { submitEmptySearch, verifyErrorMessage, insertValidNameAndSearch } from './UC3.2.1_TC3.functions.js';

test('UC3.2.1_TC3 - Ricerca scheda censimento con campo nome vuoto', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC3.2.1_TC3', 'Ricerca scheda censimento con campo nome vuoto');

    await submitEmptySearch(page, reporter);
    await verifyErrorMessage(page, reporter);
    await insertValidNameAndSearch(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
});