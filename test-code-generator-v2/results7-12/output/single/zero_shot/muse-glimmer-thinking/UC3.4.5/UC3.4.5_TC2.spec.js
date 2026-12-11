import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC3 } from '../UC3.4/UC3.4_TC1.functions.js';

import { openDetailPage, attemptModifyGeneralDataField, verifyNoEditingOptions } from './UC3.4.5_TC2.functions.js';

test('UC3.4.5_TC2 - Tentativo di modifica dei dati in pagina di dettaglio', async ({ page }, testInfo) => {
  const browserName = testInfo.project.name;
  const reporter = new TestResultReporter();
  reporter.setBrowserName(browserName);
  reporter.setTestCase('UC3.4.5_TC2', 'Tentativo di modifica dei dati in pagina di dettaglio');

  await preconditionUC3(page, null);
  await openDetailPage(page, reporter);
  await attemptModifyGeneralDataField(page, reporter);
  await verifyNoEditingOptions(page, reporter);

  reporter.onTestEnd(testInfo, { status: 'passed' });
});