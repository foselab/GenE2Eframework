import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { precondition, step1, step2 } from './UC3_TC1.functions.js';

test('UC3_TC1 - Apertura interfaccia gestione schede censimento con successo', async ({ page }) => {
  const browserName = 'chromium';
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3_TC1', 'Apertura interfaccia gestione schede censimento con successo');
  await precondition(page, reporter);
  await step1(page, reporter);
  await step2(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});