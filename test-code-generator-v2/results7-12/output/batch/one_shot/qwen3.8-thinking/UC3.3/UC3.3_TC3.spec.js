import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { executePrecondition, clickUploadButton, selectOversizedFile, attemptUpload } from './UC3.3_TC3.functions.js';

test('UC3.3_TC3 - Caricamento scheda censimento con dimensione file eccessiva', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC3.3_TC3', 'Caricamento scheda censimento con dimensione file eccessiva');

    await executePrecondition(page, reporter);
    await clickUploadButton(page, reporter);
    await selectOversizedFile(page, reporter);
    await attemptUpload(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
});