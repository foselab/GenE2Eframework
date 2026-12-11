import { test, expect } from '@playwright/test';

import { openCensusSheetPageAndClickAzioniButton, verifyAzioniPalette } from './UC3.4_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3.4_TC1: Visualizzazione azioni disponibili sulla scheda censimento', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.4_TC1', 'Visualizzazione azioni disponibili sulla scheda censimento');
  await openCensusSheetPageAndClickAzioniButton(page, reporter);
  await verifyAzioniPalette(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});