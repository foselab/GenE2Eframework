import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openCensusSheetDetailForBoundaryTest, tryToAccessNonExistingNode, verifyNoDataDisplayed } from './UC3.4.5_TC5.functions.js';

test("UC3.4.5_TC5 - Boundary test: selezione di un nodo gerarchico non esistente", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.5_TC5", "Boundary test: selezione di un nodo gerarchico non esistente");

    await openCensusSheetDetailForBoundaryTest(page, reporter);
    await tryToAccessNonExistingNode(page, reporter);
    await verifyNoDataDisplayed(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});