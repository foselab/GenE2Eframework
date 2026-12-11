import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_accessCensusSheet, step2_sortByColumn, step3_scrollColumns } from './UC3.1_TC1.functions.js';

test('UC3.1_TC1 - Visualizzazione schede censimento con dati validi e ordinamento', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.1_TC1', 'Visualizzazione schede censimento con dati validi e ordinamento');

  await step1_accessCensusSheet(page, reporter);
  await step2_sortByColumn(page, reporter);
  await step3_scrollColumns(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});