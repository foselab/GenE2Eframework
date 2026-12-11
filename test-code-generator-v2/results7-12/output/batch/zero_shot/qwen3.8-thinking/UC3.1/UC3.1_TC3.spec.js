import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_accessCensusSheet, step2_sortMultipleColumns } from './UC3.1_TC3.functions.js';

test('UC3.1_TC3 - Visualizzazione schede censimento con ordinamento su più colonne', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.1_TC3', 'Visualizzazione schede censimento con ordinamento su più colonne');

  await step1_accessCensusSheet(page, reporter);
  await step2_sortMultipleColumns(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});