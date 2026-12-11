import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { verifyUnavailableMunicipality } from './UC2.3_TC3.functions.js';

test.describe('UC2.3_TC3: Visualizzazione tabella dati generali con selezione di comune non disponibile', () => {
  test('Visualizzazione tabella dati generali con selezione di comune non disponibile', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2.3_TC3", "Visualizzazione tabella dati generali con selezione di comune non disponibile");

    await verifyUnavailableMunicipality(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});