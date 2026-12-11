import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndClickUserIcon, selectEnglish, verifyEnglishActive } from './UC5_TC2.functions.js';

test('UC5_TC2 - Selezione lingua inglese', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC5_TC2', 'Selezione lingua inglese');

    await loginAndClickUserIcon(page, reporter);
    await selectEnglish(page, reporter);
    await verifyEnglishActive(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
});