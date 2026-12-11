import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndNavigateToSearch, enterSpecialCharacters, executeSearchAndVerifyHandling } from './UC3.2_TC5.functions.js';

test('UC3.2_TC5 - Ricerca con caratteri speciali', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC3.2_TC5', 'Ricerca con caratteri speciali');

    await loginAndNavigateToSearch(page, reporter);
    await enterSpecialCharacters(page, reporter);
    await executeSearchAndVerifyHandling(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
});