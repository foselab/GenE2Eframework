import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { loginAndOpenCensusSheetSection, selectDetailOperation, verifyDetailData, navigatePodAndHomogeneousAreaHierarchy } from './UC3.4.5_TC1.functions.js';

test("UC3.4.5_TC1 - Visualizzazione dettaglio scheda censimento con dati validi", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4.5_TC1", "Visualizzazione dettaglio scheda censimento con dati validi");

    await loginAndOpenCensusSheetSection(page, reporter);
    await selectDetailOperation(page, reporter);
    await verifyDetailData(page, reporter);
    await navigatePodAndHomogeneousAreaHierarchy(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});