import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_login, step2_specialCharsUrl } from './UC3_TC3.functions.js';

test('UC3_TC3 - Selezione della sezione tramite menù laterale con caratteri speciali nel percorso', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3_TC3', 'Selezione della sezione tramite menù laterale con caratteri speciali nel percorso');

  await step1_login(page, reporter);
  await step2_specialCharsUrl(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});