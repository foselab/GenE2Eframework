import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { precondition, openDetailPage, selectNode, navigateBackAndSelect } from './UC3.4.5_TC4.functions.js';

test("UC3.4.5_TC4 - Navigazione nella gerarchia dei POD e Aree Omogenee", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.5_TC4", "Navigazione nella gerarchia dei POD e Aree Omogenee");
    await precondition(page, reporter);
    await openDetailPage(page, reporter);
    await selectNode(page, reporter);
    await navigateBackAndSelect(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});