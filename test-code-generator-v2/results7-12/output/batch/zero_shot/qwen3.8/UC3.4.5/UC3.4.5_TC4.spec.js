import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openDetailAndVerifyHierarchy, selectNodeAndVerifyDetails, navigateBackAndSelectAnotherNode } from './UC3.4.5_TC4.functions.js';

test.describe('UC3.4.5_TC4: Navigazione nella gerarchia dei POD e Aree Omogenee', () => {
  test('Navigazione nella gerarchia dei POD e Aree Omogenee', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.5_TC4", "Navigazione nella gerarchia dei POD e Aree Omogenee");

    await openCensusSheetAndVerifyList(page, reporter);
    await clickAzioniAndVerifyPalette(page, reporter);
    await openDetailAndVerifyHierarchy(page, reporter);
    await selectNodeAndVerifyDetails(page, reporter);
    await navigateBackAndSelectAnotherNode(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});