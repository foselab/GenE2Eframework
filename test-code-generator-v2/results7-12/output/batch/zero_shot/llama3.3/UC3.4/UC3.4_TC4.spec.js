import { test, expect } from '@playwright/test';

import { openCensusSheetPageAndSelectMultipleAzioni, verifyMultipleAzioniExecution } from './UC3.4_TC4.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3.4_TC4: Selezione multipla di azioni sulla stessa scheda censimento', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.4_TC4', 'Selezione multipla di azioni sulla stessa scheda censimento');
  await openCensusSheetPageAndSelectMultipleAzioni(page, reporter);
  await verifyMultipleAzioniExecution(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});