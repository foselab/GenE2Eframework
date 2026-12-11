import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC3, accessSectionWithPagination, navigatePages } from './UC3.1_TC4.functions.js';

test("UC3.1_TC4 - Visualizzazione schede censimento con paginazione", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.1_TC4", "Visualizzazione schede censimento con paginazione");
    await preconditionUC3(page, reporter);
    await accessSectionWithPagination(page, reporter);
    await navigatePages(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});