import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndClickUserIcon, selectLanguageFirstTime, selectLanguageAgain, verifyLanguagePersisted } from './UC5_TC4.functions.js';

test('UC5_TC4 - Cambio lingua ripetuto', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC5_TC4', 'Cambio lingua ripetuto');

    await loginAndClickUserIcon(page, reporter);
    await selectLanguageFirstTime(page, reporter);
    await selectLanguageAgain(page, reporter);
    await verifyLanguagePersisted(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
});