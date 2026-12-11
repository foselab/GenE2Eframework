import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndClickUserIcon, attemptUnsupportedLanguage, verifyDefaultLanguageUnchanged } from './UC5_TC3.functions.js';

test('UC5_TC3 - Selezione lingua non supportata', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC5_TC3', 'Selezione lingua non supportata');

    await loginAndClickUserIcon(page, reporter);
    await attemptUnsupportedLanguage(page, reporter);
    await verifyDefaultLanguageUnchanged(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
});