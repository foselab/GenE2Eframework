import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { precondition, openDetailPage, accessInvalidNode, verifyNoDataDisplayed } from './UC3.4.5_TC5.functions.js';

test("UC3.4.5_TC5 - Boundary test: selezione di un nodo gerarchico non esistente", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.5_TC5", "Boundary test: selezione di un nodo gerarchico non esistente");
    await precondition(page, reporter);
    await openDetailPage(page, reporter);
    await accessInvalidNode(page, reporter);
    await verifyNoDataDisplayed(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});