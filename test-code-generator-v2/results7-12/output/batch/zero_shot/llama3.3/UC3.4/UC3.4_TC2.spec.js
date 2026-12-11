import { test, expect } from '@playwright/test';

import { openCensusSheetPageAndClickUnsupportedAzione, verifyUnsupportedAzioneMessage } from './UC3.4_TC2.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3.4_TC2: Selezione di un’azione non disponibile', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.4_TC2', 'Selezione di un’azione non disponibile');
  await openCensusSheetPageAndClickUnsupportedAzione(page, reporter);
  await verifyUnsupportedAzioneMessage(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});