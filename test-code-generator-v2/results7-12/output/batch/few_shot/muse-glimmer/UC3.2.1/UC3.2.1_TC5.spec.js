import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { ensurePreconditionUC3 } from '../UC3.2/UC3.2_TC1.functions.js';

import { searchLongName, confirmSearchLong, verifyNoTruncation } from './UC3.2.1_TC5.functions.js';

test("UC3.2.1_TC5 - Ricerca scheda censimento con nome lungo", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.2.1_TC5", "Ricerca scheda censimento con nome lungo");
    await ensurePreconditionUC3(page, reporter);
    await searchLongName(page, reporter);
    await confirmSearchLong(page, reporter);
    await verifyNoTruncation(page, reporter);
    reporter.onTestEnd(test, { status: "passed" });
});