import { test, expect } from '@playwright/test';

import { insertInvalidData, verifyErrorMessages } from './UC4_TC3.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC4_TC3: Navigazione nel modulo SAVE con input non validi', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC4_TC3', 'Navigazione nel modulo SAVE con input non validi');
  await insertInvalidData(page, reporter);
  await verifyErrorMessages(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});