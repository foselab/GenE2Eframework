import { test, expect } from '@playwright/test';

import { loginWithValidCredentials } from '../UC1/UC1_TC1.functions.js';

import { searchWithNonExistentName, verifyNoResults, verifyFeedbackMessage } from './UC3.2.1_TC2.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3.2.1_TC2: Ricerca scheda censimento con nome non esistente', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.2.1_TC2', 'Ricerca scheda censimento con nome non esistente');
  await loginWithValidCredentials(page, null);
  await searchWithNonExistentName(page, reporter);
  await verifyNoResults(page, reporter);
  await verifyFeedbackMessage(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});