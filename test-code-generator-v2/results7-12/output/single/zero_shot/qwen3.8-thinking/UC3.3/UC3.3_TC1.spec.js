import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import {
  step1_preconditionLoginAndOpenCensusSheet,
  step2_clickUploadButton,
  step3_uploadValidSheet,
  step4_confirmUpload
} from './UC3.3_TC1.functions.js';

test.describe('UC3.3_TC1 - Caricamento scheda censimento con dati validi e formato supportato', () => {
  test('Caricamento scheda censimento con dati validi e formato supportato', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC3.3_TC1', 'Caricamento scheda censimento con dati validi e formato supportato');

    await step1_preconditionLoginAndOpenCensusSheet(page, reporter);
    await step2_clickUploadButton(page, reporter);
    await step3_uploadValidSheet(page, reporter);
    await step4_confirmUpload(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
  });
});