import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { precondition, step1, step2, step3 } from './UC3.3_TC4.functions.js';

test('UC3.3_TC4 - Caricamento scheda censimento senza selezionare file', async ({ page }) => {
  const browserName = 'chromium';
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.3_TC4', 'Caricamento scheda censimento senza selezionare file');
  await precondition(page, reporter);
  await step1(page, reporter);
  await step2(page, reporter);
  await step3(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});