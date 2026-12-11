import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import {
  step1_openDetailPage,
  step2_tryModifyAreaField,
  step3_verifyNoEditingOptions
} from './UC3.4.5_TC2.functions.js';

test.describe('UC3.4.5_TC2 - Tentativo di modifica dei dati in pagina di dettaglio', () => {
  test('Tentativo di modifica dei dati in pagina di dettaglio', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase('UC3.4.5_TC2', 'Tentativo di modifica dei dati in pagina di dettaglio');

    await step1_openDetailPage(page, reporter);
    await step2_tryModifyAreaField(page, reporter);
    await step3_verifyNoEditingOptions(page, reporter);

    reporter.onTestEnd(test, { status: 'passed' });
  });
});