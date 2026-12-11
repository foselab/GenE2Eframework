import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { executePrecondition, clickUploadButton, leaveFileEmpty, attemptUpload } from './UC3.3_TC4.functions.js';

test('UC3.3_TC4 - Caricamento scheda censimento senza selezionare file', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC3.3_TC4', 'Caricamento scheda censimento senza selezionare file');

    await executePrecondition(page, reporter);
    await clickUploadButton(page, reporter);
    await leaveFileEmpty(page, reporter);
    await attemptUpload(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
});