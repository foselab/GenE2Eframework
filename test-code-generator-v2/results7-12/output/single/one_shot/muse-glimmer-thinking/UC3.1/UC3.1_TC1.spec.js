import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { ensurePreconditionUC3, accessCensusSection, sortByColumn, scrollColumns } from './UC3.1_TC1.functions.js';

test("UC3.1_TC1 - Visualizzazione schede censimento con dati validi e ordinamento", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.1_TC1", "Visualizzazione schede censimento con dati validi e ordinamento");

    await ensurePreconditionUC3(page, reporter);
    await accessCensusSection(page, reporter);
    await sortByColumn(page, reporter);
    await scrollColumns(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});