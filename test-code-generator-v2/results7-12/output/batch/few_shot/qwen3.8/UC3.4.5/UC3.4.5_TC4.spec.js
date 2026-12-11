import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { openDetailAndVerifyHierarchy, selectHierarchyNode, navigateBackAndSelectAnother } from './UC3.4.5_TC4.functions.js';

test("UC3.4.5_TC4 - Navigazione nella gerarchia dei POD e Aree Omogenee", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.5_TC4", "Navigazione nella gerarchia dei POD e Aree Omogenee");

    await openDetailAndVerifyHierarchy(page, reporter);
    await selectHierarchyNode(page, reporter);
    await navigateBackAndSelectAnother(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});