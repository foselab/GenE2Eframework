import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_precondition, step2_openDetailReadOnly, step3_attemptModification, step4_verifyNoEditingOptions } from './UC3.4.5_TC2.functions.js';

test('UC3.4.5_TC2 - Tentativo di modifica dei dati in pagina di dettaglio', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.4.5_TC2', 'Tentativo di modifica dei dati in pagina di dettaglio');

  await step1_precondition(page, reporter);
  await step2_openDetailReadOnly(page, reporter);
  await step3_attemptModification(page, reporter);
  await step4_verifyNoEditingOptions(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});