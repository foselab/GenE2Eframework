import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC2/UC2_TC1.functions.js';

import { selectInvalidKpi, verifyErrorDisplayedForKpi } from './UC2.4_TC3.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC2.4_TC3: Selezione di KPI non valido per benchmarking', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC2.4_TC3', 'Selezione di KPI non valido per benchmarking');
  await loginWithValidCredentials(page, null);
  await selectInvalidKpi(page, reporter);
  await verifyErrorDisplayedForKpi(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});