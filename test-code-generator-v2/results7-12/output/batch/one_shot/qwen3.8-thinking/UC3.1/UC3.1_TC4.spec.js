import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { accessCensusSheetWithPagination, navigateBetweenPages } from './UC3.1_TC4.functions.js';

test('UC3.1_TC4 - Visualizzazione schede censimento con paginazione', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC3.1_TC4', 'Visualizzazione schede censimento con paginazione');

    await accessCensusSheetWithPagination(page, reporter);
    await navigateBetweenPages(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
});