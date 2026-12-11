import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { precondition, step1, step2 } from './UC3_TC3.functions.js';

test('UC3_TC3 - Selezione della sezione tramite menù laterale con caratteri speciali nel percorso', async ({ page }) => {
  const browserName = 'chromium';
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3_TC3', 'Selezione della sezione tramite menù laterale con caratteri speciali nel percorso');
  await precondition(page, reporter);
  await step1(page, reporter);
  await step2(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});