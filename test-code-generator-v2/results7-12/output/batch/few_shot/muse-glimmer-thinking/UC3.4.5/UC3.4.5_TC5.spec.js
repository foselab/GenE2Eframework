import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC345_TC5, openDetailPageBoundary, accessInvalidNode, verifyNoDataForInvalidNode } from './UC3.4.5_TC5.functions.js';

test("UC3.4.5_TC5 - Boundary test: selezione di un nodo gerarchico non esistente", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.5_TC5", "Boundary test: selezione di un nodo gerarchico non esistente");
    await preconditionUC345_TC5(page, reporter);
    await openDetailPageBoundary(page, reporter);
    await accessInvalidNode(page, reporter);
    await verifyNoDataForInvalidNode(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});