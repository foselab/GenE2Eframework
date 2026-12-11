import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { searchWithEmptyName, verifyError, searchWithValidNameAfterError } from './UC3.2.1_TC3.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3.2.1_TC3: Ricerca scheda censimento con campo nome vuoto', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.2.1_TC3', 'Ricerca scheda censimento con campo nome vuoto');
  await loginWithValidCredentials(page, null);
  await searchWithEmptyName(page, reporter);
  await verifyError(page, reporter);
  await searchWithValidNameAfterError(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});