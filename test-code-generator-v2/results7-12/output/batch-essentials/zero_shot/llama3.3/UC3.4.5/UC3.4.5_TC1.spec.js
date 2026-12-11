import { test, expect } from '@playwright/test';

import { openCensusSheetPageAndClickDettaglioButton, verifyDetailPage, verifyGeneralDataAndHierarchy, navigateHierarchy } from './UC3.4.5_TC1.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3.4.5_TC1: Visualizzazione dettaglio scheda censimento con dati validi', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.4.5_TC1', 'Visualizzazione dettaglio scheda censimento con dati validi');
  await openCensusSheetPageAndClickDettaglioButton(page, reporter);
  await verifyDetailPage(page, reporter);
  await verifyGeneralDataAndHierarchy(page, reporter);
  await navigateHierarchy(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});