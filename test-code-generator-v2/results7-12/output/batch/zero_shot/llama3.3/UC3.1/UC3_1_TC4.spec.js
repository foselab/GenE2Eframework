import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { openCensusSheetPageWithPagination, navigateThroughPages, verifyPagesAreLoaded } from './UC3_1_TC4.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3_1_TC4: Visualizzazione schede censimento con paginazione', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3_1_TC4', 'Visualizzazione schede censimento con paginazione');
  await loginWithValidCredentials(page, null);
  await openCensusSheetPageWithPagination(page, reporter);
  await navigateThroughPages(page, reporter);
  await verifyPagesAreLoaded(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});