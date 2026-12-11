import { test, expect } from '@playwright/test';

import { openCensusSheetPageWithLimitedUser, verifyLimitedUserAccess } from './UC3.4_TC3.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3.4_TC3: Esecuzione di un’azione su scheda censimento senza permessi', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.4_TC3', 'Esecuzione di un’azione su scheda censimento senza permessi');
  await openCensusSheetPageWithLimitedUser(page, reporter);
  await verifyLimitedUserAccess(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});