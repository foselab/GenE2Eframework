import { test, expect } from '@playwright/test';

import { openCensusSheetPageAndClickDettaglioButton, verifyErrorForNonExistingNode, verifyNoDataForNonExistingNode } from './UC3.4.5_TC5.functions.js';

import TestResultReporter from '../../models/test-result-reporter.js';

test('UC3.4.5_TC5: Boundary test: selezione di un nodo gerarchico non esistente', async ({ page, browserName }) => {
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.4.5_TC5', 'Boundary test: selezione di un nodo gerarchico non esistente');
  await openCensusSheetPageAndClickDettaglioButton(page, reporter);
  await verifyErrorForNonExistingNode(page, reporter);
  await verifyNoDataForNonExistingNode(page, reporter);
  reporter.onTestEnd(test, { status: 'passed' });
});