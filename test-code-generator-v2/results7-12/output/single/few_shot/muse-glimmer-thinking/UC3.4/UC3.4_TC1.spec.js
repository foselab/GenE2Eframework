import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { preconditionUC3, verifyCensusListVisible, clickActionsPalette } from './UC3.4_TC1.functions.js';

test("UC3.4_TC1 - Visualizzazione azioni disponibili sulla scheda censimento", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4_TC1", "Visualizzazione azioni disponibili sulla scheda censimento");

    await preconditionUC3(page, reporter);
    await verifyCensusListVisible(page, reporter);
    await clickActionsPalette(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});