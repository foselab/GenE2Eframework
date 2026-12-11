import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { startDownload, interruptDownload } from './UC3.4.1_TC5.functions.js';

test('UC3.4.1_TC5 - Download scheda censimento interrotto', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC3.4.1_TC5', 'Download scheda censimento interrotto');

    const download = await startDownload(page, reporter);
    await interruptDownload(page, reporter, download);

    reporter.onTestEnd(test, { status: 'passed' });
});