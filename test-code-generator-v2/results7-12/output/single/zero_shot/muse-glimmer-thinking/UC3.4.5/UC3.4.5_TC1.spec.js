import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC3 } from '../UC3.4/UC3.4_TC1.functions.js';

import { selectDetailOperation, verifyDetailDataPresence, navigateHierarchy } from './UC3.4.5_TC1.functions.js';

test('UC3.4.5_TC1 - Visualizzazione dettaglio scheda censimento con dati validi', async ({ page }, testInfo) => {
  const browserName = testInfo.project.name;
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.4.5_TC1', 'Visualizzazione dettaglio scheda censimento con dati validi');

  await preconditionUC3(page, null);
  await selectDetailOperation(page, reporter);
  await verifyDetailDataPresence(page, reporter);
  await navigateHierarchy(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});