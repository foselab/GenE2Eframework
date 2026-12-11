import { test } from '@playwright/test';

import TestResultReporter from '../../models/test-result-reporter.js';

import { authenticateUser, openCensusSheetSection } from '../UC3/UC3_TC1.functions.js';

import { accessCensusSheetSection, clickActionButton } from './UC3.4_TC1.functions.js';

test("UC3.4_TC1 - Visualizzazione azioni disponibili sulla scheda censimento", async ({ page, browserName }) => {
    const reporter = new TestResultReporter();
    reporter.setBrowserName(browserName);
    reporter.setTestCase("UC3.4_TC1", "Visualizzazione azioni disponibili sulla scheda censimento");

    await authenticateUser(page, null);
    await openCensusSheetSection(page, null);

    await accessCensusSheetSection(page, reporter);
    await clickActionButton(page, reporter);

    reporter.onTestEnd(test, { status: "passed" });
});