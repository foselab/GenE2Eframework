import { test, expect } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openDetailAndVerifyHierarchy, navigateToInvalidNode, verifyNoDataForInvalidNode } from './UC3.4.5_TC5.functions.js';

test.describe('UC3.4.5_TC5: Boundary test: selezione di un nodo gerarchico non esistente', () => {
  test('Boundary test: selezione di un nodo gerarchico non esistente', async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.5_TC5", "Boundary test: selezione di un nodo gerarchico non esistente");

    await openCensusSheetAndVerifyList(page, reporter);
    await clickAzioniAndVerifyPalette(page, reporter);
    await openDetailAndVerifyHierarchy(page, reporter);
    await navigateToInvalidNode(page, reporter);
    await verifyNoDataForInvalidNode(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
  });
});