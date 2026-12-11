import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginPrecondition, accessWithDifferentBrowsers, verifyNoVisualizationIssues } from './UC2_TC4.functions.js';

test("UC2_TC4 - Verifica della compatibilità con diversi browser", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC2_TC4", "Verifica della compatibilità con diversi browser");
    await loginPrecondition(page, reporter);
    await accessWithDifferentBrowsers(page, reporter);
    await verifyNoVisualizationIssues(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});