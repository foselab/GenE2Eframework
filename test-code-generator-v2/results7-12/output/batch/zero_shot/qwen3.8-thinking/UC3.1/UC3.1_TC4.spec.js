import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { step1_accessCensusSheet, step2_navigatePages } from './UC3.1_TC4.functions.js';

test('UC3.1_TC4 - Visualizzazione schede censimento con paginazione', async ({ page }, testInfo) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(testInfo.browserName);
  reporter.setTestCase('UC3.1_TC4', 'Visualizzazione schede censimento con paginazione');

  await step1_accessCensusSheet(page, reporter);
  await step2_navigatePages(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});