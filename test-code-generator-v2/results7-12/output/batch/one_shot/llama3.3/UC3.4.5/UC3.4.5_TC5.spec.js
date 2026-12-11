import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openNonExistentNode, verifyErrorMessage, verifyNoData } from './UC3.4.5_TC5.functions.js';

test("UC3.4.5_TC5 - Boundary test: selezione di un nodo gerarchico non esistente", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.5_TC5", "Boundary test: selezione di un nodo gerarchico non esistente");

    await openNonExistentNode(page, reporter);
    await verifyErrorMessage(page, reporter);
    await verifyNoData(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});