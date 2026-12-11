import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { selectDeleteAndVerifyClearMessage, confirmAndVerifyClearSuccessMessage } from './UC3.4.2_TC5.functions.js';

test('UC3.4.2_TC5 - Usabilità: eliminazione di scheda censimento con messaggio di conferma chiaro', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC3.4.2_TC5', 'Usabilità: eliminazione di scheda censimento con messaggio di conferma chiaro');

    await selectDeleteAndVerifyClearMessage(page, reporter);
    await confirmAndVerifyClearSuccessMessage(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
});