import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { executePrecondition, clickUploadButton, selectUnsupportedFile, attemptUpload } from './UC3.3_TC2.functions.js';

test('UC3.3_TC2 - Caricamento scheda censimento con formato non supportato', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC3.3_TC2', 'Caricamento scheda censimento con formato non supportato');

    await executePrecondition(page, reporter);
    await clickUploadButton(page, reporter);
    await selectUnsupportedFile(page, reporter);
    await attemptUpload(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
});