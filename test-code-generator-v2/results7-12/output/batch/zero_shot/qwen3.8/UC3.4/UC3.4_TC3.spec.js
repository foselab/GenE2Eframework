import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openCensusSheetAndVerifyList, attemptRestrictedActionAndVerifyDenial } from './UC3.4_TC3.functions.js';

test.describe('UC3.4_TC3: Esecuzione di un’azione su scheda censimento senza permessi', () => {
  test('Esecuzione di un’azione su scheda censimento senza permessi', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4_TC3", "Esecuzione di un’azione su scheda censimento senza permessi");

    await openCensusSheetAndVerifyList(page, reporter);
    await attemptRestrictedActionAndVerifyDenial(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});