import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openDetailPage, verifyGeneralDataAndHierarchy, navigateHierarchy } from './UC3.4.5_TC1.functions.js';

test.describe('UC3.4.5_TC1: Visualizzazione dettaglio scheda censimento con dati validi', () => {
  test('Visualizzazione dettaglio scheda censimento con dati validi', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.5_TC1", "Visualizzazione dettaglio scheda censimento con dati validi");

    await openCensusSheetAndVerifyList(page, reporter);
    await clickAzioniAndVerifyPalette(page, reporter);
    await openDetailPage(page, reporter);
    await verifyGeneralDataAndHierarchy(page, reporter);
    await navigateHierarchy(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});