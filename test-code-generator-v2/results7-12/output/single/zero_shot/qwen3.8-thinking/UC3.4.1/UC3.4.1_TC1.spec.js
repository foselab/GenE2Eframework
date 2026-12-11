import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import {
  step1_precondition,
  step2_selectDownload,
  step3_verifyDownload
} from './UC3.4.1_TC1.functions.js';

test.describe('UC3.4.1_TC1 - Download scheda censimento con successo', () => {
  test('Download scheda censimento con successo', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC3.4.1_TC1', 'Download scheda censimento con successo');

    await step1_precondition(page, reporter);
    const download = await step2_selectDownload(page, reporter);
    await step3_verifyDownload(page, reporter, download);

    reporter.onTestEnd(test, { status: 'passed' });
  });
});