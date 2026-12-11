import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC345_TC4, openDetailPageHierarchy, selectNodeDetails, navigateBackAndSelect } from './UC3.4.5_TC4.functions.js';

test("UC3.4.5_TC4 - Navigazione nella gerarchia dei POD e Aree Omogenee", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.5_TC4", "Navigazione nella gerarchia dei POD e Aree Omogenee");
    await preconditionUC345_TC4(page, reporter);
    await openDetailPageHierarchy(page, reporter);
    await selectNodeDetails(page, reporter);
    await navigateBackAndSelect(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});