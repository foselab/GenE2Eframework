import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_login, step2_selectCensusSheet } from './UC3_TC1.functions.js';

test('UC3_TC1 - Apertura interfaccia gestione schede censimento con successo', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3_TC1', 'Apertura interfaccia gestione schede censimento con successo');

  await step1_login(page, reporter);
  await step2_selectCensusSheet(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});